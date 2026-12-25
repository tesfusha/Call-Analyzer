import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildCloudCallSet,
  callDeletionKey,
  createCallIndex,
  emptyCallDeletions,
  mergeCallDeletionEntries,
  mergeCallFromCloud,
  splitCloudCalls,
  withoutDeletedCalls,
} from '../src/lib/callLogMerge';
import { chunkCallsForCloud, computeCallsSyncFingerprint } from '../src/lib/callLogCloudSync';
import type { CallRecord } from '../src/types/call';

const call = (over: Partial<CallRecord> = {}): CallRecord => ({
  id: 'android_5',
  number: '+251911000001',
  name: null,
  direction: 'incoming',
  sim: null,
  timestamp: 1_760_000_000_000,
  duration: 30,
  note: null,
  tag: null,
  ...over,
});

test('a new phone reusing an old phone id is a different call, and both are kept', () => {
  const old = call();
  const fresh = call({ number: '+251922000002', timestamp: old.timestamp + 86_400_000 });
  const index = createCallIndex([old]);
  assert.equal(index.find(fresh), undefined);
  assert.notEqual(index.withFreeId(fresh).id, old.id);
  assert.equal(index.find(call({ id: 'other' })), 0, 'same number, time and length is the same call');

  const all = buildCloudCallSet([fresh], [old]);
  assert.equal(chunkCallsForCloud(all).totalCalls, 2, 'neither is lost in the cloud copy');
});

test('a deleted call stays deleted after a sync, and importing it again brings it back', () => {
  const gone = call();
  const kept = call({ id: 'android_6', timestamp: gone.timestamp + 1000 });
  const key = callDeletionKey(gone);
  const deleted = { ...emptyCallDeletions(), entries: { [key]: 100 } };
  assert.deepEqual(withoutDeletedCalls([gone, kept], deleted), [kept]);
  const split = splitCloudCalls([gone, kept], [], deleted, true);
  assert.deepEqual(split, { visible: [kept], cloudOnly: [] });

  const restored = mergeCallDeletionEntries(deleted.entries, { [key]: -200 });
  assert.deepEqual(withoutDeletedCalls([gone], { ...deleted, entries: restored }), [gone]);
  assert.deepEqual(mergeCallDeletionEntries(restored, deleted.entries), restored, 'latest change wins');
});

test('clearing this device hides old cloud calls here but never drops them from the cloud', () => {
  const old = call();
  const recent = call({ id: 'android_9', timestamp: old.timestamp + 5000 });
  const cleared = { ...emptyCallDeletions(), hiddenBefore: old.timestamp + 1 };
  const { visible, cloudOnly } = splitCloudCalls([old, recent], [], cleared, true);
  assert.deepEqual(visible, [recent]);
  assert.deepEqual(buildCloudCallSet(visible, cloudOnly).length, 2);
  assert.deepEqual(splitCloudCalls([old], [old], cleared, true).visible, [old], 'synced again by the user');
});

test('the side edited last wins, so a cleared note does not come back from the cloud', () => {
  const cloud = call({ note: 'old note', tag: 'Work' });
  const clearedHere = call({ editedAt: 500 });
  assert.equal(mergeCallFromCloud(clearedHere, cloud).merged.note, null);
  const clearedElsewhere = call({ editedAt: 900 });
  const merged = mergeCallFromCloud(call({ note: 'old note', editedAt: 500 }), clearedElsewhere);
  assert.equal(merged.merged.note, null);
  assert.equal(merged.merged.editedAt, 900);
  assert.equal(mergeCallFromCloud(call(), cloud).merged.note, 'old note', 'never edited: fill the gap');
  assert.notEqual(
    computeCallsSyncFingerprint([call({ note: 'a', editedAt: 1 })]),
    computeCallsSyncFingerprint([call({ note: 'b', editedAt: 2 })]),
    'changing the words of a note is noticed',
  );
});
