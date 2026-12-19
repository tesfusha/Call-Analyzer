import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_HOLIDAY_NOTIFICATION_HOUR,
  buildHolidayUserGreeting,
  buildYesterdayCallSummary,
  clampMorningSummaryHour,
  computeHolidayMorningTriggerMs,
  computeNextMorningTriggerMs,
  formatMorningHourLabel,
} from '@/src/lib/dailyDigest';
import { DEFAULT_TARIFFS } from '@/src/lib/ethiopia';
import { CURRENT_BACKUP_SCHEMA_VERSION, parseBackupImport } from '@/src/lib/import';
import type { CallRecord } from '@/src/types/call';

function makeCall(overrides: Partial<CallRecord> & { id: string; timestamp: number }): CallRecord {
  return {
    id: overrides.id,
    name: overrides.name ?? 'Abebe Kebede',
    number: overrides.number ?? '+251911223344',
    direction: overrides.direction ?? 'outgoing',
    timestamp: overrides.timestamp,
    duration: overrides.duration ?? 60,
    sim: overrides.sim ?? 'SIM 1',
    note: overrides.note ?? '',
    tag: overrides.tag ?? '',
  };
}

test('buildYesterdayCallSummary skips silently when yesterday had 0 calls', () => {
  const now = new Date(2026, 3, 20, 8, 5, 0); // April 20, 2026 08:05
  const todayCall = makeCall({
    id: 'today-1',
    timestamp: new Date(2026, 3, 20, 7, 30, 0).getTime(),
  });
  const twoDaysAgoCall = makeCall({
    id: 'older-1',
    timestamp: new Date(2026, 3, 18, 15, 0, 0).getTime(),
  });

  const result = buildYesterdayCallSummary([todayCall, twoDaysAgoCall], DEFAULT_TARIFFS, 'english', now);
  assert.equal(result, null);
});

test('buildYesterdayCallSummary computes totals without leaking names or phone numbers', () => {
  const now = new Date(2026, 3, 20, 8, 0, 0); // April 20, 2026 08:00
  const calls: CallRecord[] = [
    makeCall({
      id: 'y1',
      name: 'Secret Contact',
      number: '+251911998877',
      direction: 'outgoing',
      duration: 120, // 2m * 0.72 = 1.44 ETB
      sim: 'SIM 1',
      timestamp: new Date(2026, 3, 19, 10, 15, 0).getTime(),
    }),
    makeCall({
      id: 'y2',
      name: 'Another Person',
      number: '+251700112233',
      direction: 'incoming',
      duration: 180, // 3m, incoming = 0 ETB
      sim: 'SIM 2',
      timestamp: new Date(2026, 3, 19, 14, 0, 0).getTime(),
    }),
    makeCall({
      id: 'y3',
      name: 'Missed Caller',
      number: '+251922334455',
      direction: 'missed',
      duration: 0,
      sim: 'SIM 1',
      timestamp: new Date(2026, 3, 19, 19, 45, 0).getTime(),
    }),
  ];

  const tariffs = {
    ...DEFAULT_TARIFFS,
    sim1RatePerMin: 0.72,
    sim2RatePerMin: 0.6,
    billingMode: 'per-second' as const,
  };

  const summary = buildYesterdayCallSummary(calls, tariffs, 'english', now);
  assert.ok(summary);
  assert.equal(summary.dateKey, '2026-04-19');
  assert.equal(summary.totalCalls, 3);
  assert.equal(summary.outgoingCalls, 1);
  assert.equal(summary.incomingCalls, 1);
  assert.equal(summary.missedCalls, 1);
  assert.equal(summary.totalDurationSec, 300);
  assert.equal(summary.estimatedCostEtb, 1.44);
  assert.match(summary.body, /3 calls/);
  assert.match(summary.body, /5m talk time/);
  assert.match(summary.body, /~1\.44 ETB/);
  assert.match(summary.body, /1 missed/);
  // Privacy check: never leak contact names or phone numbers
  assert.ok(!summary.body.includes('Secret'));
  assert.ok(!summary.body.includes('911998877'));
  assert.ok(!summary.title.includes('Secret'));
});

test('buildYesterdayCallSummary formats cleanly in Amharic', () => {
  const now = new Date(2026, 3, 20, 8, 0, 0);
  const calls: CallRecord[] = [
    makeCall({
      id: 'am1',
      direction: 'outgoing',
      duration: 90,
      sim: 'SIM 1',
      timestamp: new Date(2026, 3, 19, 11, 0, 0).getTime(),
    }),
  ];
  const summary = buildYesterdayCallSummary(
    calls,
    { ...DEFAULT_TARIFFS, sim1RatePerMin: 1, billingMode: 'per-minute' },
    'amharic',
    now,
  );
  assert.ok(summary);
  assert.equal(summary.title, 'የትናንት የጥሪ ማጠቃለያ');
  assert.equal(summary.estimatedCostEtb, 2); // 90s rounded up to 2 min * 1 ETB
  assert.match(summary.body, /1 ጥሪ/);
  assert.match(summary.body, /~2\.00 ብር/);
});

test('buildHolidayUserGreeting personalizes safely and ignores email/phone strings', () => {
  const holiday = { name: 'Fasika', description: 'Ethiopian Easter' };

  const named = buildHolidayUserGreeting(holiday, 'Dawit Bekele', 'english');
  assert.equal(named.title, 'Melkam Fasika, Dawit!');
  assert.equal(named.actionLabel, 'Send Wishes');

  const emailName = buildHolidayUserGreeting(holiday, 'dawit@example.com', 'english');
  assert.equal(emailName.title, 'Melkam Fasika!');

  const phoneName = buildHolidayUserGreeting(holiday, '+251911223344', 'english');
  assert.equal(phoneName.title, 'Melkam Fasika!');

  const amharic = buildHolidayUserGreeting({ name: 'ፋሲካ', description: '' }, 'ዳዊት', 'amharic');
  assert.equal(amharic.title, 'መልካም ፋሲካ ዳዊት!');
  assert.equal(amharic.actionLabel, 'ምኞት ላክ');
});

test('morning and holiday trigger timestamps schedule accurately', () => {
  const before8 = new Date(2026, 3, 20, 7, 30, 0);
  const sameDayTrigger = new Date(computeNextMorningTriggerMs(8, before8));
  assert.equal(sameDayTrigger.getDate(), 20);
  assert.equal(sameDayTrigger.getHours(), 8);
  assert.equal(sameDayTrigger.getMinutes(), 0);

  const after8 = new Date(2026, 3, 20, 8, 1, 0);
  const nextDayTrigger = new Date(computeNextMorningTriggerMs(8, after8));
  assert.equal(nextDayTrigger.getDate(), 21);
  assert.equal(nextDayTrigger.getHours(), 8);

  assert.equal(DEFAULT_HOLIDAY_NOTIFICATION_HOUR, 7);
  const defaultHolidayTrigger = new Date(
    computeHolidayMorningTriggerMs({ year: 2026, month: 9, day: 11 }),
  );
  assert.equal(defaultHolidayTrigger.getFullYear(), 2026);
  assert.equal(defaultHolidayTrigger.getMonth(), 8); // September (0-indexed)
  assert.equal(defaultHolidayTrigger.getDate(), 11);
  assert.equal(defaultHolidayTrigger.getHours(), 7);
  assert.equal(defaultHolidayTrigger.getMinutes(), 0);

  const holidayTrigger = new Date(computeHolidayMorningTriggerMs({ year: 2026, month: 9, day: 11 }, 8));
  assert.equal(holidayTrigger.getFullYear(), 2026);
  assert.equal(holidayTrigger.getMonth(), 8); // September (0-indexed)
  assert.equal(holidayTrigger.getDate(), 11);
  assert.equal(holidayTrigger.getHours(), 8);

  assert.equal(clampMorningSummaryHour(0), 8);
  assert.equal(clampMorningSummaryHour(2), 8);
  assert.equal(clampMorningSummaryHour(22), 12);
  assert.equal(clampMorningSummaryHour(undefined), 8);
  assert.equal(formatMorningHourLabel(2), '8:00 AM');
  assert.equal(formatMorningHourLabel(7), '7:00 AM');
  assert.equal(formatMorningHourLabel(8), '8:00 AM');
  assert.equal(formatMorningHourLabel(12), '12:00 PM');
});

test('backup import preserves and clamps morningSummary alert settings', () => {
  const payload = JSON.stringify({
    schemaVersion: CURRENT_BACKUP_SCHEMA_VERSION,
    exportedAt: Date.now(),
    calls: [],
    settings: {
      alertTypePrefs: {
        missedCalls: true,
        scheduledCalls: true,
        birthdays: true,
        holidays: true,
        quietContacts: false,
        morningSummary: false,
        morningSummaryHour: 19,
      },
    },
  });

  const parsed = parseBackupImport(payload);
  assert.equal(parsed.settings?.alertTypePrefs?.morningSummary, false);
  assert.equal(parsed.settings?.alertTypePrefs?.morningSummaryHour, 12);

  const defaultPayload = JSON.stringify({
    schemaVersion: CURRENT_BACKUP_SCHEMA_VERSION,
    exportedAt: Date.now(),
    calls: [],
    settings: {
      alertTypePrefs: {
        missedCalls: true,
        scheduledCalls: true,
        birthdays: true,
        holidays: true,
        quietContacts: false,
      },
    },
  });
  const parsedDefault = parseBackupImport(defaultPayload);
  assert.equal(parsedDefault.settings?.alertTypePrefs?.morningSummary, true);
  assert.equal(parsedDefault.settings?.alertTypePrefs?.morningSummaryHour, 8);
});

test('morning preferences migrate legacy 2 AM and preserve selected hours', async () => {
  const { sanitizeAlertTypePrefs } = await import('../src/store/sanitizers');
  for (const hour of [undefined, 2, 5, 7, 8, 10, 12]) {
    const prefs = sanitizeAlertTypePrefs({ morningSummaryHour: hour });
    assert.equal(prefs.morningSummaryHour, hour && hour >= 5 ? hour : 8);
  }
});

test('period comparisons exclude current calls and handle custom and open ranges', async () => {
  const { previousPeriod } = await import('../src/lib/stats');
  const now = new Date(2026, 11, 18, 11);
  const calls = [2, 4, 11, 16, 17, 18].map(day => makeCall({
    id: String(day), timestamp: new Date(2026, 11, day, 11).getTime(),
  }));
  assert.deepEqual(previousPeriod(calls, '7d', now, null)?.map(c=>c.id), ['4']);
  assert.deepEqual(previousPeriod(calls, 'yesterday', now, null)?.map(c=>c.id), ['16']);
  assert.deepEqual(previousPeriod(calls, 'custom', now, { start:'2026-12-17', end:'2026-12-18' })?.map(c=>c.id), ['16']);
  assert.equal(previousPeriod(calls, 'all', now, null), null);
});
