import test from 'node:test';
import assert from 'node:assert/strict';

import { detectCarrier, isHiddenCallerNumber } from '@/src/lib/ethiopia';
import { computeContactStatuses, detectQuickMissedCallbacks } from '@/src/lib/gamification';
import {
  findLongGapReturnCalls,
  quietContactsAnalysis,
  unreturnedMissedCalls,
} from '@/src/lib/reminders';
import type { CallRecord } from '@/src/types/call';

function makeCall(overrides: Partial<CallRecord> = {}): CallRecord {
  return {
    id: 'call-1',
    number: '+251941505775',
    name: 'Melek',
    direction: 'incoming',
    sim: 'SIM 1',
    timestamp: Date.UTC(2026, 2, 15, 10, 0, 0),
    duration: 45,
    note: null,
    tag: null,
    ...overrides,
  };
}

test('isHiddenCallerNumber detects private, unknown, restricted, payphone, and blank tokens', () => {
  for (const hidden of [
    '',
    '   ',
    'Private Number',
    'private',
    'Unknown',
    'Restricted',
    'Hidden',
    'Anonymous',
    'Payphone',
    '-1',
    '-2',
    '-3',
  ]) {
    assert.equal(isHiddenCallerNumber(hidden), true, `Expected hidden for "${hidden}"`);
  }

  for (const dialable of ['0911223344', '+251941505775', '0712345678', '888']) {
    assert.equal(isHiddenCallerNumber(dialable), false, `Expected dialable for "${dialable}"`);
  }

  assert.equal(detectCarrier('Private Number'), 'International / Other');
  assert.equal(detectCarrier('0911223344'), 'ETC');
});

test('unreturnedMissedCalls excludes Private Number and Unknown calls while keeping real missed calls', () => {
  const now = new Date(Date.UTC(2026, 2, 20, 12, 0, 0));
  const calls: CallRecord[] = [
    makeCall({
      id: 'm-private',
      number: 'Private Number',
      name: null,
      direction: 'missed',
      duration: 0,
      timestamp: now.getTime() - 60 * 60_000,
    }),
    makeCall({
      id: 'm-unknown',
      number: 'Unknown',
      name: null,
      direction: 'missed',
      duration: 0,
      timestamp: now.getTime() - 45 * 60_000,
    }),
    makeCall({
      id: 'm-real',
      number: '0911223344',
      name: 'Abebe',
      direction: 'missed',
      duration: 0,
      timestamp: now.getTime() - 30 * 60_000,
    }),
  ];

  const unreturned = unreturnedMissedCalls(calls, new Set(), now, 7);
  assert.equal(unreturned.length, 1);
  assert.equal(unreturned[0]?.id, 'm-real');
});

test('quietContactsAnalysis, findLongGapReturnCalls, detectQuickMissedCallbacks, and computeContactStatuses ignore hidden callers', () => {
  const now = new Date(Date.UTC(2026, 3, 20, 12, 0, 0));
  const day = 86_400_000;

  const hiddenCalls: CallRecord[] = [
    makeCall({
      id: 'h-1',
      number: 'Private Number',
      name: null,
      direction: 'incoming',
      duration: 60,
      timestamp: now.getTime() - 40 * day,
    }),
    makeCall({
      id: 'h-2',
      number: 'Private Number',
      name: null,
      direction: 'incoming',
      duration: 60,
      timestamp: now.getTime() - 39 * day,
    }),
    makeCall({
      id: 'h-3',
      number: 'Private Number',
      name: null,
      direction: 'incoming',
      duration: 60,
      timestamp: now.getTime() - 38 * day,
    }),
    makeCall({
      id: 'h-4',
      number: 'Private Number',
      name: null,
      direction: 'incoming',
      duration: 60,
      timestamp: now.getTime() - 1 * day,
    }),
    makeCall({
      id: 'h-5',
      number: 'Unknown',
      name: null,
      direction: 'missed',
      duration: 0,
      timestamp: now.getTime() - 10 * 60_000,
    }),
    makeCall({
      id: 'h-6',
      number: 'Unknown',
      name: null,
      direction: 'outgoing',
      duration: 30,
      timestamp: now.getTime() - 5 * 60_000,
    }),
  ];

  const quiet = quietContactsAnalysis(hiddenCalls, { now });
  assert.equal(quiet.active.length, 0);
  assert.equal(quiet.dormant.length, 0);

  const longGap = findLongGapReturnCalls(hiddenCalls, { now, minGapDays: 30, maxAgeDays: 7 });
  assert.equal(longGap.length, 0);

  const quick = detectQuickMissedCallbacks(hiddenCalls, [], 15, now.getTime());
  assert.equal(quick.addedPoints.length, 0);

  const statuses = computeContactStatuses(hiddenCalls, {}, 15, now.getTime());
  assert.deepEqual(Object.keys(statuses), []);
});
