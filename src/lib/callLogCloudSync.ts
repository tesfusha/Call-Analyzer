import {
  Timestamp,
  collection,
  doc,
  getDocs,
  getDocsFromServer,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { isNativeCapacitor } from '@/src/lib/capacitor';
import {
  OperationType,
  clampStr,
  db,
  handleFirestoreError,
  isFirestoreOfflineError,
} from '@/src/lib/firebase';
import type { CallDirection, CallRecord, SimSlot } from '@/src/types/call';

export const CLOUD_CALL_SYNC_MAX_CALLS = 25000;
export const CLOUD_CALL_SYNC_BATCH_SIZE = 250;
const FIRESTORE_WRITE_BATCH_OP_LIMIT = 200;

const VALID_DIRECTIONS: ReadonlySet<CallDirection> = new Set([
  'incoming',
  'outgoing',
  'missed',
  'rejected',
  'blocked',
  'voicemail',
]);

type CompactCloudCall = {
  id: string;
  number: string;
  name: string | null;
  direction: CallDirection;
  sim: SimSlot;
  timestamp: number;
  duration: number;
  note: string | null;
  tag: string | null;
};

function sanitizeCallForCloud(call: CallRecord): CompactCloudCall {
  const dir: CallDirection = VALID_DIRECTIONS.has(call.direction) ? call.direction : 'missed';
  const sim: SimSlot = call.sim === 'SIM 1' || call.sim === 'SIM 2' ? call.sim : null;
  return {
    id: clampStr(String(call.id || '').trim() || `c_${call.timestamp}`, 128),
    number: clampStr(String(call.number || '').trim(), 40),
    name: typeof call.name === 'string' && call.name.trim() ? clampStr(call.name.trim(), 120) : null,
    direction: dir,
    sim,
    timestamp: Number.isFinite(call.timestamp) && call.timestamp > 0 ? Math.round(call.timestamp) : Date.now(),
    duration: Number.isFinite(call.duration) && call.duration > 0 ? Math.round(call.duration) : 0,
    note: typeof call.note === 'string' && call.note.trim() ? clampStr(call.note.trim(), 240) : null,
    tag: typeof call.tag === 'string' && call.tag.trim() ? clampStr(call.tag.trim(), 48) : null,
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
  };
}

export function computeCallsSyncFingerprint(calls: CallRecord[]): string {
  const recent = [...calls]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, CLOUD_CALL_SYNC_MAX_CALLS);
  let annotatedCount = 0;
  let durationSum = 0;
  for (let i = 0; i < recent.length; i += 1) {
    const c = recent[i];
    durationSum += c.duration || 0;
    if (c.note || c.tag || c.name) annotatedCount += 1;
  }
  const first = recent[0];
  const last = recent[recent.length - 1];
  return `${recent.length}:${first?.id ?? ''}:${first?.timestamp ?? 0}:${last?.id ?? ''}:${annotatedCount}:${durationSum}`;
}

export async function pushCallLogsToCloud(
  uid: string,
  calls: CallRecord[],
): Promise<{ uploadedCalls: number; batches: number; syncedAtMs: number }> {
  const path = `users/${uid}/callSyncBatches`;
  const recent = [...calls]
    .filter((c) => c && typeof c.number === 'string' && c.number.trim().length > 0)
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, CLOUD_CALL_SYNC_MAX_CALLS)
    .map(sanitizeCallForCloud);

  const chunks: CompactCloudCall[][] = [];
  for (let i = 0; i < recent.length; i += CLOUD_CALL_SYNC_BATCH_SIZE) {
    chunks.push(recent.slice(i, i + CLOUD_CALL_SYNC_BATCH_SIZE));
  }
  if (chunks.length === 0) {
    chunks.push([]);
  }

  const totalBatches = chunks.length;
  const sourcePlatform: 'android' | 'web' = isNativeCapacitor() ? 'android' : 'web';

  try {
    // Check for leftover stale batch docs to delete cleanly
    const q = query(collection(db, 'users', uid, 'callSyncBatches'), where('uid', '==', uid));
    const existingSnap = await getDocs(q).catch(() => null);

    type WriteOp =
      | { kind: 'set'; ref: ReturnType<typeof doc>; data: Record<string, unknown> }
      | { kind: 'delete'; ref: ReturnType<typeof doc> };

    const ops: WriteOp[] = chunks.map((chunk, idx) => ({
      kind: 'set',
      ref: doc(db, 'users', uid, 'callSyncBatches', `batch_${idx}`),
      data: {
        uid,
        batchIndex: idx,
        totalBatches,
        calls: chunk,
        sourcePlatform,
        syncedAt: serverTimestamp(),
      },
    }));

    if (existingSnap) {
      const keepIds = new Set(chunks.map((_, idx) => `batch_${idx}`));
      existingSnap.docs.forEach((d) => {
        if (!keepIds.has(d.id)) {
          ops.push({ kind: 'delete', ref: d.ref });
        }
      });
    }

    for (let i = 0; i < ops.length; i += FIRESTORE_WRITE_BATCH_OP_LIMIT) {
      const slice = ops.slice(i, i + FIRESTORE_WRITE_BATCH_OP_LIMIT);
      const batch = writeBatch(db);
      for (const op of slice) {
        if (op.kind === 'set') {
          batch.set(op.ref, op.data);
        } else {
          batch.delete(op.ref);
        }
      }
      await batch.commit();
    }

    return {
      uploadedCalls: recent.length,
      batches: totalBatches,
      syncedAtMs: Date.now(),
    };
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      throw new Error('OFFLINE');
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function pullCallLogsFromCloud(
  uid: string,
  options?: { preferServer?: boolean },
): Promise<{
  calls: CallRecord[];
  syncedAtMs: number | null;
  sourcePlatform: 'android' | 'web' | null;
}> {
  const path = `users/${uid}/callSyncBatches`;
  try {
    const q = query(collection(db, 'users', uid, 'callSyncBatches'), where('uid', '==', uid));
    const snap = options?.preferServer
      ? await getDocsFromServer(q).catch(() => getDocs(q))
      : await getDocs(q);

    if (snap.empty) {
      return { calls: [], syncedAtMs: null, sourcePlatform: null };
    }

    const docs = snap.docs
      .map((d) => d.data() as Record<string, unknown>)
      .sort((a, b) => Number(a.batchIndex ?? 0) - Number(b.batchIndex ?? 0));

    const merged: CallRecord[] = [];
    let latestMs: number | null = null;
    let sourcePlatform: 'android' | 'web' | null = null;

    for (const d of docs) {
      const rawCalls = Array.isArray(d.calls) ? d.calls : [];
      for (let i = 0; i < rawCalls.length; i += 1) {
        const hydrated = hydrateCallFromCloud(rawCalls[i]);
        if (hydrated) merged.push(hydrated);
      }
      const syncedAt = d.syncedAt;
      const ms =
        syncedAt instanceof Timestamp
          ? syncedAt.toMillis()
          : syncedAt && typeof (syncedAt as { toMillis?: () => number }).toMillis === 'function'
            ? (syncedAt as { toMillis: () => number }).toMillis()
            : null;
      if (ms && (latestMs === null || ms > latestMs)) {
        latestMs = ms;
      }
      if (d.sourcePlatform === 'android' || d.sourcePlatform === 'web') {
        sourcePlatform = d.sourcePlatform;
      }
    }

    return { calls: merged, syncedAtMs: latestMs, sourcePlatform };
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      return { calls: [], syncedAtMs: null, sourcePlatform: null };
    }
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function clearCloudCallLogBatches(uid: string): Promise<void> {
  const path = `users/${uid}/callSyncBatches`;
  try {
    const q = query(collection(db, 'users', uid, 'callSyncBatches'), where('uid', '==', uid));
    const snap = await getDocs(q);
    if (snap.empty) return;
    for (let i = 0; i < snap.docs.length; i += FIRESTORE_WRITE_BATCH_OP_LIMIT) {
      const slice = snap.docs.slice(i, i + FIRESTORE_WRITE_BATCH_OP_LIMIT);
      const batch = writeBatch(db);
      slice.forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      throw new Error('You are offline. Connect to clear cloud call logs.');
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
