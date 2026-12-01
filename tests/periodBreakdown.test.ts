import test from 'node:test';
import assert from 'node:assert/strict';

import { computePeriodBreakdown, filterByRange } from '@/src/lib/stats';
import type { CallRecord } from '@/src/types/call';

function makeCall(overrides: Partial<CallRecord> = {}): CallRecord {
  return {
    id: `call-${Math.random().toString(36).slice(2, 8)}`,
    number: '+251941505775',
    name: 'Dawit',
    direction: 'outgoing',
    sim: 'SIM 1',
    timestamp: new Date(2026, 11, 1, 10, 0, 0).getTime(),
    duration: 60,
    note: null,
    tag: null,
    ...overrides,
  };
}

test('filterByRange handles today and yesterday local day boundaries accurately', () => {
  const now = new Date(2026, 11, 2, 8, 0, 0); // Dec 2 08:00 local

  const todayCall = makeCall({
    id: 'today-1',
    timestamp: new Date(2026, 11, 2, 0, 1, 0).getTime(),
  });
  const yesterdayLate = makeCall({
    id: 'yest-late',
    timestamp: new Date(2026, 11, 1, 23, 59, 0).getTime(),
  });
  const yesterdayMorning = makeCall({
    id: 'yest-am',
    timestamp: new Date(2026, 11, 1, 8, 0, 0).getTime(),
  });
  const twoDaysAgo = makeCall({
    id: 'old-1',
    timestamp: new Date(2026, 10, 30, 22, 0, 0).getTime(),
  });

  const all = [todayCall, yesterdayLate, yesterdayMorning, twoDaysAgo];

  assert.deepEqual(
    filterByRange(all, 'today', now).map((c) => c.id),
    ['today-1'],
  );
  assert.deepEqual(
    filterByRange(all, 'yesterday', now).map((c) => c.id),
    ['yest-late', 'yest-am'],
  );
});

test('computePeriodBreakdown returns top caller, longest call, most callers, and missed return status', () => {
  const yestBase = new Date(2026, 11, 1, 9, 0, 0).getTime();
  const todayReturnTs = new Date(2026, 11, 2, 7, 30, 0).getTime();

  const yesterdayCalls: CallRecord[] = [
    // Abel: 4 short calls totaling 160s -> Most Caller (#1 by count)
    makeCall({ id: 'a1', number: '+251911000111', name: 'Abel', direction: 'outgoing', duration: 40, timestamp: yestBase }),
    makeCall({ id: 'a2', number: '0911000111', name: 'Abel', direction: 'incoming', duration: 50, timestamp: yestBase + 10_000 }),
    makeCall({ id: 'a3', number: '0911000111', name: 'Abel', direction: 'outgoing', duration: 30, timestamp: yestBase + 20_000 }),
    makeCall({ id: 'a4', number: '0911000111', name: 'Abel', direction: 'incoming', duration: 40, timestamp: yestBase + 30_000 }),

    // Sara: 2 long calls totaling 900s -> Top Caller by duration AND Longest single call (620s)
    makeCall({ id: 's1', number: '0922000222', name: 'Sara', direction: 'incoming', duration: 280, timestamp: yestBase + 40_000 }),
    makeCall({ id: 's2', number: '+251922000222', name: 'Sara', direction: 'outgoing', duration: 620, timestamp: yestBase + 50_000 }),

    // Hana: 1 missed call returned later that same day, plus 1 outgoing callback
    makeCall({ id: 'h-missed', number: '0933000333', name: 'Hana', direction: 'missed', duration: 0, timestamp: yestBase + 60_000 }),
    makeCall({ id: 'h-cb', number: '+251933000333', name: 'Hana', direction: 'outgoing', duration: 45, timestamp: yestBase + 120_000 }),

    // Dawit: 1 missed call yesterday, returned THIS morning (in allCalls, not in yesterdayCalls)
    makeCall({ id: 'd-missed', number: '0944000444', name: 'Dawit', direction: 'missed', duration: 0, timestamp: yestBase + 180_000 }),

    // Meron: 1 missed call yesterday, never returned
    makeCall({ id: 'm-missed', number: '0955000555', name: 'Meron', direction: 'missed', duration: 0, timestamp: yestBase + 240_000 }),

    // Hidden caller missed call
    makeCall({ id: 'p-missed', number: 'Private Number', name: null, direction: 'missed', duration: 0, timestamp: yestBase + 250_000 }),
  ];

  const allCalls: CallRecord[] = [
    ...yesterdayCalls,
    makeCall({ id: 'd-today-cb', number: '+251944000444', name: 'Dawit', direction: 'incoming', duration: 90, timestamp: todayReturnTs }),
  ];

  const breakdown = computePeriodBreakdown(yesterdayCalls, allCalls);

  // Top caller by duration is Sara (900s across 2 calls)
  assert.ok(breakdown.topCaller);
  assert.equal(breakdown.topCaller.name, 'Sara');
  assert.equal(breakdown.topCaller.duration, 900);
  assert.equal(breakdown.topCaller.count, 2);

  // Longest single call ("long minute") is s2 (620s)
  assert.ok(breakdown.longestCall);
  assert.equal(breakdown.longestCall.id, 's2');
  assert.equal(breakdown.longestCall.duration, 620);

  // Most callers (#1 is Abel with 4 calls, #2 is Sara & Hana with 2 calls)
  assert.equal(breakdown.mostCallers[0].name, 'Abel');
  assert.equal(breakdown.mostCallers[0].count, 4);
  assert.equal(breakdown.mostCallers[1].name, 'Sara');
  assert.equal(breakdown.mostCallers[1].count, 2);

  // Missed calls sorted newest-first, with returned check using full history
  assert.equal(breakdown.missedCalls.length, 4);
  const byId = Object.fromEntries(breakdown.missedCalls.map((item) => [item.call.id, item.returned]));
  assert.equal(byId['h-missed'], true);
  assert.equal(byId['d-missed'], true);
  assert.equal(byId['m-missed'], false);
  assert.equal(byId['p-missed'], false);
  assert.equal(breakdown.unreturnedMissedCount, 2);
});
