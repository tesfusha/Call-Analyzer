import {
  Timestamp,
  collection,
  doc,
  getDocFromServer,
  getDocs,
  getDocsFromServer,
  limit,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { isNativeCapacitor } from '@/src/lib/capacitor';
import { sanitizeCallDeletions } from '@/src/lib/callLogMerge';
import {
  OperationType,
  clampStr,
  db,
  handleFirestoreError,
  isFirestoreOfflineError,
} from '@/src/lib/firebase';
import type { CallDirection, CallRecord, SimSlot } from '@/src/types/call';

export const CLOUD_CALL_SYNC_MAX_CALLS = 50_000;
export const CLOUD_CALL_SYNC_BATCH_SIZE = 250;
export const CLOUD_CALL_SYNC_MAX_BATCHES = 250;
// Conservative per-document byte budget (<45% of Firestore's 1 MiB hard doc limit,
// leaving generous headroom for Firestore protobuf framing & metadata fields).
export const CLOUD_CALL_SYNC_MAX_DOC_BYTES = 450_000;
// Paced commit wave limits (far below Firestore's 10 MiB / 500-op commit ceiling).
export const CLOUD_CALL_SYNC_COMMIT_MAX_OPS = 8;
export const CLOUD_CALL_SYNC_COMMIT_MAX_BYTES = 2_500_000;
export const CLOUD_CALL_SYNC_PULL_PAGE_SIZE = 5;
const CLOUD_CALL_SYNC_DELETE_PAGE_SIZE = 25;
const PER_CALL_PROTOBUF_OVERHEAD_BYTES = 140;
const BATCH_ENVELOPE_OVERHEAD_BYTES = 256;

const utf8Encoder = new TextEncoder();

const VALID_DIRECTIONS: ReadonlySet<CallDirection> = new Set([
  'incoming',
  'outgoing',
  'missed',
  'rejected',
  'blocked',
  'voicemail',
]);

export type CompactCloudCall = {
  id: string;
  number: string;
  name: string | null;
  direction: CallDirection;
  sim: SimSlot;
  timestamp: number;
  duration: number;
  note: string | null;
  tag: string | null;
  /** Only present once the user edited the call's name, note or tag. */
  editedAt?: number;
};

export interface CloudCallSyncProgress {
  phase: 'pull' | 'push';
  completedBatches: number;
  totalBatches: number;
  processedCalls: number;
}

export interface ChunkedCloudBatch {
  batchIndex: number;
  calls: CompactCloudCall[];
  estimatedBytes: number;
  hash: string;
}

type SyncedBatchCacheEntry = {
  totalBatches: number;
  hashes: Map<number, string>;
};

const syncedBatchCacheByUid = new Map<string, SyncedBatchCacheEntry>();

/** Thrown when another device changed the cloud copy since this one last read it. */
export const CLOUD_CALLS_CHANGED = 'CLOUD_CALLS_CHANGED';
const DELETIONS_DOC_ID = 'deletions';

export function hasCloudCallBatchCache(uid: string): boolean {
  return syncedBatchCacheByUid.has(uid);
}

export function resetCloudCallBatchCache(uid?: string): void {
  if (uid) {
    syncedBatchCacheByUid.delete(uid);
  } else {
    syncedBatchCacheByUid.clear();
  }
}

function utf8ByteLength(str: string | null | undefined): number {
  if (!str) return 0;
  return utf8Encoder.encode(str).length;
}

export function estimateCompactCallBytes(call: CompactCloudCall): number {
  return (
    PER_CALL_PROTOBUF_OVERHEAD_BYTES +
    utf8ByteLength(call.id) +
    utf8ByteLength(call.number) +
    utf8ByteLength(call.name) +
    utf8ByteLength(call.direction) +
    utf8ByteLength(call.sim) +
    utf8ByteLength(call.note) +
    utf8ByteLength(call.tag) +
    16 // two 64-bit numeric fields (timestamp, duration)
  );
}

export function computeChunkHash(calls: readonly CompactCloudCall[]): string {
  // Fast deterministic FNV-1a 32-bit rolling hash across all fields in the chunk
  let hash = 0x811c9dc5;
  const feed = (s: string) => {
    for (let i = 0; i < s.length; i += 1) {
      hash ^= s.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
  };
  for (let i = 0; i < calls.length; i += 1) {
    const c = calls[i];
    feed(c.id);
    feed('|');
    feed(c.number);
    feed('|');
    feed(c.name ?? '');
    feed('|');
    feed(c.direction);
    feed('|');
    feed(c.sim ?? '');
    feed('|');
    feed(String(c.timestamp));
    feed('|');
    feed(String(c.duration));
    feed('|');
    feed(c.note ?? '');
    feed('|');
    feed(c.tag ?? '');
    if (c.editedAt) {
      feed('|');
      feed(String(c.editedAt));
    }
    feed('\n');
  }
  return `${calls.length}:${(hash >>> 0).toString(16)}`;
}

function readEditedAt(raw: unknown): number {
  return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? Math.round(raw) : 0;
}

export function sanitizeCallForCloud(call: CallRecord): CompactCloudCall {
  const dir: CallDirection = VALID_DIRECTIONS.has(call.direction) ? call.direction : 'missed';
  const sim: SimSlot = call.sim === 'SIM 1' || call.sim === 'SIM 2' ? call.sim : null;
  return {
    id: clampStr(String(call.id || '').trim() || `c_${call.timestamp}`, 128),
    number: clampStr(String(call.number || '').trim(), 40),
    name: typeof call.name === 'string' && call.name.trim() ? clampStr(call.name.trim(), 120) : null,
    direction: dir,
    sim,
    timestamp:
      Number.isFinite(call.timestamp) && call.timestamp > 0 ? Math.round(call.timestamp) : Date.now(),
    duration: Number.isFinite(call.duration) && call.duration > 0 ? Math.round(call.duration) : 0,
    note: typeof call.note === 'string' && call.note.trim() ? clampStr(call.note.trim(), 240) : null,
    tag: typeof call.tag === 'string' && call.tag.trim() ? clampStr(call.tag.trim(), 48) : null,
    ...(readEditedAt(call.editedAt) ? { editedAt: readEditedAt(call.editedAt) } : {}),
  };
}

function hydrateCallFromCloud(raw: unknown): CallRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const id = typeof obj.id === 'string' ? obj.id.trim() : '';
  const number = typeof obj.number === 'string' ? obj.number.trim() : '';
  const timestamp = Number(obj.timestamp);
  if (!id || !number || !Number.isFinite(timestamp) || timestamp <= 0) return null;
  const rawDir = String(obj.direction || 'missed') as CallDirection;
  const direction: CallDirection = VALID_DIRECTIONS.has(rawDir) ? rawDir : 'missed';
  const sim: SimSlot = obj.sim === 'SIM 1' || obj.sim === 'SIM 2' ? obj.sim : null;
  const duration = Math.max(0, Math.round(Number(obj.duration) || 0));
  return {
    id,
    number,
    name: typeof obj.name === 'string' && obj.name.trim() ? obj.name.trim() : null,
    direction,
    sim,
    timestamp: Math.round(timestamp),
    duration,
    note: typeof obj.note === 'string' && obj.note.trim() ? obj.note.trim() : null,
    tag: typeof obj.tag === 'string' && obj.tag.trim() ? obj.tag.trim() : null,
    ...(readEditedAt(obj.editedAt) ? { editedAt: readEditedAt(obj.editedAt) } : {}),
  };
}

function readBatchCalls(data: Record<string, unknown>): { calls: CallRecord[]; hash: string } {
  const calls: CallRecord[] = [];
  for (const raw of Array.isArray(data.calls) ? data.calls : []) {
    const hydrated = hydrateCallFromCloud(raw);
    if (hydrated) calls.push(hydrated);
  }
  return { calls, hash: computeChunkHash(calls.map(sanitizeCallForCloud)) };
}

/**
 * Splits call logs into stable oldest-first chunks bounded by BOTH item count
 * (<= CLOUD_CALL_SYNC_BATCH_SIZE) AND estimated Firestore document byte size
 * (<= CLOUD_CALL_SYNC_MAX_DOC_BYTES).
 *
 * Oldest-first ordering keeps earlier batches immutable as new calls arrive,
 * so incremental cloud sync only needs to write the trailing batch(es).
 */
export function chunkCallsForCloud(
  calls: readonly CallRecord[],
  options?: {
    maxCalls?: number;
    maxBatchSize?: number;
    maxDocBytes?: number;
    maxBatches?: number;
  },
): {
  batches: ChunkedCloudBatch[];
  totalCalls: number;
} {
  const maxCalls = Math.max(1, options?.maxCalls ?? CLOUD_CALL_SYNC_MAX_CALLS);
  const maxBatchSize = Math.max(1, Math.min(300, options?.maxBatchSize ?? CLOUD_CALL_SYNC_BATCH_SIZE));
  const maxDocBytes = Math.max(
    4_096,
    Math.min(800_000, options?.maxDocBytes ?? CLOUD_CALL_SYNC_MAX_DOC_BYTES),
  );
  const maxBatches = Math.max(
    1,
    Math.min(CLOUD_CALL_SYNC_MAX_BATCHES, options?.maxBatches ?? CLOUD_CALL_SYNC_MAX_BATCHES),
  );

  // Deduplicate by ID, keep the latest `maxCalls`, then order chronologically (oldest-first)
  // so appending new calls leaves existing earlier batch documents unchanged.
  const dedupedById = new Map<string, CompactCloudCall>();
  for (let i = 0; i < calls.length; i += 1) {
    const raw = calls[i];
    if (!raw || typeof raw.number !== 'string' || raw.number.trim().length === 0) continue;
    const clean = sanitizeCallForCloud(raw);
    if (!dedupedById.has(clean.id)) {
      dedupedById.set(clean.id, clean);
    }
  }

  const recentNewestFirst = Array.from(dedupedById.values())
    .sort((a, b) => b.timestamp - a.timestamp || b.id.localeCompare(a.id))
    .slice(0, maxCalls);

  // Reverse to oldest-first for append-stable chunking
  const chronological = recentNewestFirst.reverse();

  const rawChunks: Array<{ calls: CompactCloudCall[]; estimatedBytes: number }> = [];
  let currentCalls: CompactCloudCall[] = [];
  let currentBytes = BATCH_ENVELOPE_OVERHEAD_BYTES;

  for (let i = 0; i < chronological.length; i += 1) {
    const item = chronological[i];
    const itemBytes = estimateCompactCallBytes(item);
    const wouldExceedCount = currentCalls.length >= maxBatchSize;
    const wouldExceedBytes =
      currentCalls.length > 0 && currentBytes + itemBytes > maxDocBytes;

    if (wouldExceedCount || wouldExceedBytes) {
      rawChunks.push({ calls: currentCalls, estimatedBytes: currentBytes });
      currentCalls = [];
      currentBytes = BATCH_ENVELOPE_OVERHEAD_BYTES;
    }
    currentCalls.push(item);
    currentBytes += itemBytes;
  }

  if (currentCalls.length > 0) {
    rawChunks.push({ calls: currentCalls, estimatedBytes: currentBytes });
  }

  // If byte-budgeted splitting produced more batches than Firestore rules allow,
  // retain the newest `maxBatches` chunks so recent history is never truncated.
  const boundedChunks =
    rawChunks.length > maxBatches ? rawChunks.slice(rawChunks.length - maxBatches) : rawChunks;

  if (boundedChunks.length === 0) {
    boundedChunks.push({ calls: [], estimatedBytes: BATCH_ENVELOPE_OVERHEAD_BYTES });
  }

  let totalCalls = 0;
  const batches: ChunkedCloudBatch[] = boundedChunks.map((chunk, idx) => {
    totalCalls += chunk.calls.length;
    return {
      batchIndex: idx,
      calls: chunk.calls,
      estimatedBytes: chunk.estimatedBytes,
      hash: computeChunkHash(chunk.calls),
    };
  });

  return { batches, totalCalls };
}

export type CloudWriteOp =
  | { kind: 'set'; batchIndex: number; estimatedBytes: number; data: Record<string, unknown> }
  | { kind: 'delete'; batchId: string; estimatedBytes: number };

/**
 * Partitions write/delete operations into paced commit waves bounded by BOTH
 * op count (<= maxOps) AND byte payload (<= maxBytes), staying safely below
 * Firestore's 10 MiB commit limit and preventing write spikes.
 */
export function partitionCommitWaves<T extends { estimatedBytes: number }>(
  ops: readonly T[],
  maxOps = CLOUD_CALL_SYNC_COMMIT_MAX_OPS,
  maxBytes = CLOUD_CALL_SYNC_COMMIT_MAX_BYTES,
): T[][] {
  const waves: T[][] = [];
  let current: T[] = [];
  let currentBytes = 0;

  for (let i = 0; i < ops.length; i += 1) {
    const op = ops[i];
    const opBytes = Math.max(256, op.estimatedBytes);
    if (
      current.length > 0 &&
      (current.length >= maxOps || currentBytes + opBytes > maxBytes)
    ) {
      waves.push(current);
      current = [];
      currentBytes = 0;
    }
    current.push(op);
    currentBytes += opBytes;
  }
  if (current.length > 0) {
    waves.push(current);
  }
  return waves;
}

function yieldToEventLoop(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

export function computeCallsSyncFingerprint(calls: CallRecord[]): string {
  const recent = [...calls]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, CLOUD_CALL_SYNC_MAX_CALLS);
  let annotatedCount = 0;
  let durationSum = 0;
  let editedSum = 0;
  for (let i = 0; i < recent.length; i += 1) {
    const c = recent[i];
    durationSum += c.duration || 0;
    editedSum += c.editedAt || 0;
    if (c.note || c.tag || c.name) annotatedCount += 1;
  }
  const first = recent[0];
  const last = recent[recent.length - 1];
  return `${recent.length}:${first?.id ?? ''}:${first?.timestamp ?? 0}:${last?.id ?? ''}:${annotatedCount}:${durationSum}:${editedSum}`;
}

function readTimestampMs(raw: unknown): number | null {
  if (raw instanceof Timestamp) return raw.toMillis();
  if (raw && typeof (raw as { toMillis?: () => number }).toMillis === 'function') {
    return (raw as { toMillis: () => number }).toMillis();
  }
  return null;
}

export async function pushCallLogsToCloud(
  uid: string,
  calls: CallRecord[],
  options?: {
    onProgress?: (progress: CloudCallSyncProgress) => void;
    forceRewriteAll?: boolean;
    /** Re-read the batches about to change first; throws CLOUD_CALLS_CHANGED if another device wrote them. */
    verifyFirst?: boolean;
  },
): Promise<{
  uploadedCalls: number;
  batches: number;
  writtenBatches: number;
  skippedBatches: number;
  syncedAtMs: number;
}> {
  const path = `users/${uid}/callSyncBatches`;
  const { batches, totalCalls } = chunkCallsForCloud(calls);
  const totalBatches = batches.length;
  const sourcePlatform: 'android' | 'web' = isNativeCapacitor() ? 'android' : 'web';

  try {
    const cached = options?.forceRewriteAll ? undefined : syncedBatchCacheByUid.get(uid);
    const prevTotalBatches = cached?.totalBatches ?? null;

    type PlannedOp =
      | {
          kind: 'set';
          batchIndex: number;
          callCount: number;
          estimatedBytes: number;
          ref: ReturnType<typeof doc>;
          data: Record<string, unknown>;
        }
      | {
          kind: 'delete';
          callCount: number;
          estimatedBytes: number;
          ref: ReturnType<typeof doc>;
        };

    const ops: PlannedOp[] = [];
    let skippedBatches = 0;

    for (let idx = 0; idx < batches.length; idx += 1) {
      const chunk = batches[idx];
      const cachedHash = cached?.hashes.get(idx);
      const manifestChanged = idx === 0 && prevTotalBatches !== totalBatches;
      const chunkUnchanged =
        Boolean(cached) &&
        cachedHash === chunk.hash &&
        !manifestChanged;

      if (chunkUnchanged) {
        skippedBatches += 1;
        continue;
      }

      ops.push({
        kind: 'set',
        batchIndex: idx,
        callCount: chunk.calls.length,
        estimatedBytes: chunk.estimatedBytes,
        ref: doc(db, 'users', uid, 'callSyncBatches', `batch_${idx}`),
        data: {
          uid,
          batchIndex: idx,
          totalBatches,
          calls: chunk.calls,
          sourcePlatform,
          syncedAt: serverTimestamp(),
        },
      });
    }

    // Delete any stale trailing batch documents if batch count shrank or no cache existed yet
    if (prevTotalBatches !== null && prevTotalBatches > totalBatches) {
      for (let staleIdx = totalBatches; staleIdx < prevTotalBatches; staleIdx += 1) {
        ops.push({
          kind: 'delete',
          callCount: 0,
          estimatedBytes: 256,
          ref: doc(db, 'users', uid, 'callSyncBatches', `batch_${staleIdx}`),
        });
      }
    } else if (prevTotalBatches === null) {
      const keepIds = new Set(batches.map((b) => `batch_${b.batchIndex}`));
      const staleQuery = query(
        collection(db, 'users', uid, 'callSyncBatches'),
        where('uid', '==', uid),
      );
      const existingSnap = await getDocs(staleQuery).catch(() => null);
      if (existingSnap) {
        existingSnap.docs.forEach((d) => {
          if (d.id !== DELETIONS_DOC_ID && !keepIds.has(d.id)) {
            ops.push({
              kind: 'delete',
              callCount: 0,
              estimatedBytes: 256,
              ref: d.ref,
            });
          }
        });
      }
    }

    if (options?.verifyFirst && cached && ops.length > 0) {
      const toCheck = new Set<number>([0]);
      for (const op of ops) {
        if (op.kind === 'set') toCheck.add(op.batchIndex);
      }
      // A new batch must still be absent, an existing one must still hold what we last saw.
      await Promise.all(
        Array.from(toCheck, async (idx) => {
          const snap = await getDocFromServer(doc(db, 'users', uid, 'callSyncBatches', `batch_${idx}`));
          const data = snap.exists() ? (snap.data() as Record<string, unknown>) : null;
          const unchanged = data
            ? cached.hashes.get(idx) === readBatchCalls(data).hash &&
              (idx !== 0 || Number(data.totalBatches) === cached.totalBatches)
            : idx >= cached.totalBatches;
          if (!unchanged) throw new Error(CLOUD_CALLS_CHANGED);
        }),
      );
    }

    const waves = partitionCommitWaves(ops);
    let completedBatches = skippedBatches;
    let processedCalls = batches.reduce(
      (sum, b) => (cached?.hashes.get(b.batchIndex) === b.hash && !(b.batchIndex === 0 && prevTotalBatches !== totalBatches) ? sum + b.calls.length : sum),
      0,
    );
    let writtenBatches = 0;

    if (ops.length > 0) {
      options?.onProgress?.({
        phase: 'push',
        completedBatches,
        totalBatches,
        processedCalls,
      });
    }

    for (let w = 0; w < waves.length; w += 1) {
      const slice = waves[w];
      const batch = writeBatch(db);
      let waveSetCount = 0;
      let waveCalls = 0;
      for (const op of slice) {
        if (op.kind === 'set') {
          batch.set(op.ref, op.data);
          waveSetCount += 1;
          waveCalls += op.callCount;
        } else {
          batch.delete(op.ref);
        }
      }
      await batch.commit();
      writtenBatches += waveSetCount;
      completedBatches = Math.min(totalBatches, completedBatches + waveSetCount);
      processedCalls = Math.min(totalCalls, processedCalls + waveCalls);
      options?.onProgress?.({
        phase: 'push',
        completedBatches,
        totalBatches,
        processedCalls,
      });
      if (w + 1 < waves.length) {
        await yieldToEventLoop();
      }
    }

    const nextHashes = new Map<number, string>();
    for (const chunk of batches) {
      nextHashes.set(chunk.batchIndex, chunk.hash);
    }
    syncedBatchCacheByUid.set(uid, {
      totalBatches,
      hashes: nextHashes,
    });

    return {
      uploadedCalls: totalCalls,
      batches: totalBatches,
      writtenBatches,
      skippedBatches,
      syncedAtMs: Date.now(),
    };
  } catch (error) {
    // Some batches may already be written, so read the cloud again before the next push.
    syncedBatchCacheByUid.delete(uid);
    if (error instanceof Error && error.message === CLOUD_CALLS_CHANGED) throw error;
    if (isFirestoreOfflineError(error)) {
      throw new Error('OFFLINE');
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Reads the whole cloud copy from the server. If any part cannot be read it throws 'OFFLINE':
 * an unread cloud copy must never look like an empty one, or the next push would overwrite it.
 */
export async function pullCallLogsFromCloud(
  uid: string,
  options?: {
    onProgress?: (progress: CloudCallSyncProgress) => void;
  },
): Promise<{
  calls: CallRecord[];
  syncedAtMs: number | null;
  sourcePlatform: 'android' | 'web' | null;
  batches: number;
}> {
  const path = `users/${uid}/callSyncBatches`;
  const readBatchDoc = async (batchIndex: number) => {
    return getDocFromServer(doc(db, 'users', uid, 'callSyncBatches', `batch_${batchIndex}`));
  };

  try {
    // 1. Read manifest batch_0 first so we know exact totalBatches with zero collection scan
    const firstSnap = await readBatchDoc(0);
    if (!firstSnap.exists()) {
      syncedBatchCacheByUid.set(uid, { totalBatches: 0, hashes: new Map() });
      return { calls: [], syncedAtMs: null, sourcePlatform: null, batches: 0 };
    }

    const firstData = firstSnap.data() as Record<string, unknown>;
    const declaredTotal = Math.max(
      1,
      Math.min(CLOUD_CALL_SYNC_MAX_BATCHES, Math.round(Number(firstData.totalBatches) || 1)),
    );

    const merged: CallRecord[] = [];
    const pulledHashes = new Map<number, string>();
    let latestMs: number | null = null;
    let sourcePlatform: 'android' | 'web' | null = null;
    let completedBatches = 0;

    const ingestBatchData = (idx: number, data: Record<string, unknown>) => {
      const batchCalls = readBatchCalls(data);
      merged.push(...batchCalls.calls);
      pulledHashes.set(idx, batchCalls.hash);
      const ms = readTimestampMs(data.syncedAt);
      if (ms && (latestMs === null || ms > latestMs)) {
        latestMs = ms;
      }
      if (data.sourcePlatform === 'android' || data.sourcePlatform === 'web') {
        sourcePlatform = data.sourcePlatform;
      }
    };

    ingestBatchData(0, firstData);
    completedBatches = 1;
    options?.onProgress?.({
      phase: 'pull',
      completedBatches,
      totalBatches: declaredTotal,
      processedCalls: merged.length,
    });

    // 2. Paginate remaining batch_1 .. batch_{declaredTotal - 1} in bounded concurrent waves
    for (let start = 1; start < declaredTotal; start += CLOUD_CALL_SYNC_PULL_PAGE_SIZE) {
      const end = Math.min(declaredTotal, start + CLOUD_CALL_SYNC_PULL_PAGE_SIZE);
      const indices: number[] = [];
      for (let idx = start; idx < end; idx += 1) {
        indices.push(idx);
      }

      const snaps = await Promise.all(indices.map((idx) => readBatchDoc(idx)));
      for (let i = 0; i < snaps.length; i += 1) {
        const snap = snaps[i];
        if (snap.exists()) {
          ingestBatchData(indices[i], snap.data() as Record<string, unknown>);
        }
      }
      completedBatches = end;
      options?.onProgress?.({
        phase: 'pull',
        completedBatches,
        totalBatches: declaredTotal,
        processedCalls: merged.length,
      });

      if (end < declaredTotal) {
        await yieldToEventLoop();
      }
    }

    syncedBatchCacheByUid.set(uid, {
      totalBatches: declaredTotal,
      hashes: pulledHashes,
    });

    return {
      calls: merged,
      syncedAtMs: latestMs,
      sourcePlatform,
      batches: declaredTotal,
    };
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      throw new Error('OFFLINE');
    }
    handleFirestoreError(error, OperationType.GET, path);
  }
}

/** Calls the user deleted, kept next to the batches. Older app versions ignore this document. */
export async function pullCallDeletionEntries(uid: string): Promise<Record<string, number>> {
  const path = `users/${uid}/callSyncBatches/${DELETIONS_DOC_ID}`;
  try {
    const snap = await getDocFromServer(doc(db, 'users', uid, 'callSyncBatches', DELETIONS_DOC_ID));
    if (!snap.exists()) return {};
    const rows = (snap.data() as Record<string, unknown>).calls;
    const first = Array.isArray(rows) ? (rows[0] as { entries?: unknown } | undefined) : undefined;
    return sanitizeCallDeletions({ entries: first?.entries }).entries;
  } catch (error) {
    if (isFirestoreOfflineError(error)) throw new Error('OFFLINE');
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function pushCallDeletionEntries(
  uid: string,
  entries: Record<string, number>,
): Promise<void> {
  const path = `users/${uid}/callSyncBatches/${DELETIONS_DOC_ID}`;
  try {
    const batch = writeBatch(db);
    // Same shape as a call batch, so the security rules already accept it.
    batch.set(doc(db, 'users', uid, 'callSyncBatches', DELETIONS_DOC_ID), {
      uid,
      batchIndex: 0,
      totalBatches: 1,
      calls: [{ entries }],
      sourcePlatform: isNativeCapacitor() ? 'android' : 'web',
      syncedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    if (isFirestoreOfflineError(error)) throw new Error('OFFLINE');
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function clearCloudCallLogBatches(uid: string): Promise<void> {
  const path = `users/${uid}/callSyncBatches`;
  try {
    // Paginated delete loop (25 docs per page) avoids unbounded memory/write spikes
    for (let page = 0; page < 20; page += 1) {
      const q = query(
        collection(db, 'users', uid, 'callSyncBatches'),
        where('uid', '==', uid),
        limit(CLOUD_CALL_SYNC_DELETE_PAGE_SIZE),
      );
      const snap = await getDocsFromServer(q);
      if (snap.empty) break;
      const batch = writeBatch(db);
      snap.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
      if (snap.docs.length < CLOUD_CALL_SYNC_DELETE_PAGE_SIZE) break;
      await yieldToEventLoop();
    }
    syncedBatchCacheByUid.delete(uid);
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      throw new Error('You are offline. Connect to clear cloud call logs.');
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
