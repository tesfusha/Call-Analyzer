import { isHiddenCallerNumber } from '@/src/lib/ethiopia';
import { buildCallDedupKey, makeCallId } from '@/src/lib/import';
import type { CallRecord } from '@/src/types/call';

/**
 * What the user removed from their history, so a cloud or phone sync does not bring it back.
 * - `entries`: per call key, +time = deleted at, -time = put back at (latest change wins). Synced.
 * - `hiddenBefore`: "Clear Call History" on this device only. The cloud copy is left alone.
 */
export type CallDeletions = {
  entries: Record<string, number>;
  hiddenBefore: number;
};

export const MAX_CALL_DELETIONS = 4_000;

export function emptyCallDeletions(): CallDeletions {
  return { entries: {}, hiddenBefore: 0 };
}

/** Built from number, time and length, so it stays the same call on any phone. */
export function callDeletionKey(call: Pick<CallRecord, 'number' | 'timestamp' | 'duration'>): string {
  return makeCallId(call);
}

export function sanitizeCallDeletions(raw: unknown): CallDeletions {
  const out = emptyCallDeletions();
  if (!raw || typeof raw !== 'object') return out;
  const obj = raw as { entries?: unknown; hiddenBefore?: unknown };
  if (obj.entries && typeof obj.entries === 'object') {
    for (const [key, value] of Object.entries(obj.entries as Record<string, unknown>)) {
      if (key.length <= 64 && typeof value === 'number' && Number.isFinite(value) && value !== 0) {
        out.entries[key] = Math.round(value);
      }
    }
  }
  if (typeof obj.hiddenBefore === 'number' && obj.hiddenBefore > 0) {
    out.hiddenBefore = Math.round(obj.hiddenBefore);
  }
  return out;
}

export function mergeCallDeletionEntries(
  a: Record<string, number>,
  b: Record<string, number>,
): Record<string, number> {
  const merged: Record<string, number> = { ...a };
  for (const [key, value] of Object.entries(b)) {
    const current = merged[key];
    if (current === undefined || Math.abs(value) > Math.abs(current)) merged[key] = value;
  }
  const keys = Object.keys(merged);
  if (keys.length <= MAX_CALL_DELETIONS) return merged;
  return Object.fromEntries(
    keys
      .sort((x, y) => Math.abs(merged[y]) - Math.abs(merged[x]))
      .slice(0, MAX_CALL_DELETIONS)
      .map((key) => [key, merged[key]]),
  );
}

export function sameDeletionEntries(a: Record<string, number>, b: Record<string, number>): boolean {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key]);
}

export function isCallDeleted(call: CallRecord, deletions: CallDeletions): boolean {
  return (deletions.entries[callDeletionKey(call)] ?? 0) > 0;
}

export function withoutDeletedCalls(calls: CallRecord[], deletions: CallDeletions): CallRecord[] {
  if (!Object.values(deletions.entries).some((value) => value > 0)) return calls;
  const kept = calls.filter((call) => !isCallDeleted(call, deletions));
  return kept.length === calls.length ? calls : kept;
}

/**
 * Finds the same call in a list. Phone ids (android_12) restart on every phone, so an equal id
 * only counts when the call also happened at the same moment.
 */
export function createCallIndex(calls: readonly CallRecord[]) {
  const byId = new Map<string, number>();
  const byDedup = new Map<string, number>();
  const timestamps: number[] = [];
  const add = (call: CallRecord, idx: number) => {
    byId.set(call.id, idx);
    byDedup.set(buildCallDedupKey(call), idx);
    timestamps[idx] = Math.round(call.timestamp);
  };
  calls.forEach(add);
  return {
    add,
    find(call: CallRecord): number | undefined {
      const idIdx = byId.get(call.id);
      if (idIdx !== undefined && timestamps[idIdx] === Math.round(call.timestamp)) return idIdx;
      return byDedup.get(buildCallDedupKey(call));
    },
    /** Same call under an id nobody else in the list uses. */
    withFreeId(call: CallRecord): CallRecord {
      return byId.has(call.id) ? { ...call, id: makeCallId(call) } : call;
    },
  };
}

/** Cloud merge: the side edited last wins, so a cleared note or tag stays cleared. */
export function mergeCallFromCloud(
  existing: CallRecord,
  incoming: CallRecord,
): { merged: CallRecord; changed: boolean } {
  const mine = existing.editedAt ?? 0;
  const theirs = incoming.editedAt ?? 0;
  const sim = existing.sim ?? incoming.sim ?? null;
  let merged: CallRecord;
  if (theirs > mine) {
    merged = {
      ...existing,
      name: incoming.name,
      note: incoming.note,
      tag: incoming.tag,
      sim,
      editedAt: theirs,
    };
  } else if (mine > 0) {
    merged = { ...existing, sim };
  } else {
    merged = {
      ...existing,
      name: existing.name?.trim() ? existing.name : incoming.name?.trim() || null,
      note: existing.note?.trim() ? existing.note : incoming.note?.trim() || null,
      tag: existing.tag?.trim() ? existing.tag : incoming.tag?.trim() || null,
      sim,
    };
  }
  const changed =
    merged.name !== existing.name ||
    merged.note !== existing.note ||
    merged.tag !== existing.tag ||
    merged.sim !== existing.sim ||
    merged.editedAt !== existing.editedAt;
  return changed ? { merged, changed } : { merged: existing, changed };
}

/**
 * Splits cloud calls into those to show here and those kept only in the cloud
 * (cleared on this device, or private numbers switched off). Deleted calls are in neither.
 */
export function splitCloudCalls(
  cloudCalls: readonly CallRecord[],
  localCalls: readonly CallRecord[],
  deletions: CallDeletions,
  includeHiddenNumbers: boolean,
): { visible: CallRecord[]; cloudOnly: CallRecord[] } {
  const local = createCallIndex(localCalls);
  const visible: CallRecord[] = [];
  const cloudOnly: CallRecord[] = [];
  for (const call of cloudCalls) {
    if (isCallDeleted(call, deletions)) continue;
    const hidden =
      call.timestamp <= deletions.hiddenBefore ||
      (!includeHiddenNumbers && call.id.startsWith('android_') && isHiddenCallerNumber(call.number));
    if (hidden && local.find(call) === undefined) cloudOnly.push(call);
    else visible.push(call);
  }
  return { visible, cloudOnly };
}

/** Everything the cloud copy should hold: this device's calls plus the cloud-only ones. */
export function buildCloudCallSet(
  localCalls: readonly CallRecord[],
  cloudOnly: readonly CallRecord[],
): CallRecord[] {
  if (cloudOnly.length === 0) return [...localCalls];
  const out = [...localCalls];
  const index = createCallIndex(out);
  for (const call of cloudOnly) {
    if (index.find(call) !== undefined) continue;
    const next = index.withFreeId(call);
    index.add(next, out.length);
    out.push(next);
  }
  return out;
}
