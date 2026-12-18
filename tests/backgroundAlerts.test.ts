import test from 'node:test';
import assert from 'node:assert/strict';
import { getContactKey } from '@/src/lib/contacts';
import { backgroundContacts } from '@/src/lib/reminders';
import type { CallRecord } from '@/src/types/call';

function call(day: number, number = '0911000000'): CallRecord {
  return {
    id: String(day), number, name: 'Test', direction: 'incoming', sim: 'SIM 1',
    timestamp: Date.UTC(2026, 1, day), duration: 20, note: null, tag: null,
  };
}

test('background plan groups local and international numbers and preserves snooze', () => {
  const key = getContactKey('0911000000');
  const calls = [call(1), call(6), call(11), call(16, '+251911000000'), call(18, 'Restricted')];
  const people = backgroundContacts(calls, new Set(), { [key]: 123456 }, 45, true);
  assert.equal(people.length, 1);
  assert.equal(people[0].threshold, 11);
  assert.equal(people[0].snooze, 123456);
  assert.equal(people[0].connected, call(16).timestamp);
  assert.deepEqual(backgroundContacts(calls, new Set([`contact:${key}`]), {}, 45, true), []);
});

test('missed calls affect gap history without resetting the last connected call', () => {
  const calls = [call(1), call(2), { ...call(12), direction: 'missed' as const, duration: 0 }];
  const [person] = backgroundContacts(calls, new Set(), {}, 45, true);
  assert.equal(person.threshold, 30);
  assert.equal(person.connected, call(2).timestamp);
  assert.equal(person.latest, call(12).timestamp);
  const muted = new Set([`quiet:${person.key}`]);
  assert.deepEqual(backgroundContacts(calls, muted, {}, 45, false), []);
  assert.equal(backgroundContacts(calls, muted, {}, 45, true)[0].threshold, 0);
});
