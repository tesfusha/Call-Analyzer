import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEMO_RECORDING_SCENE_PLAN,
  buildAdmin2DemoShowcase,
  buildDemoScenePlanClipboardText,
  isDemoRecordingAccountEmail,
} from '../src/lib/demoShowcase';
import {
  isLegacySampleCall,
  isLegacySampleContactProfile,
  isLegacySampleScheduledCall,
} from '../src/lib/contacts';
import { computeContactStatuses } from '../src/lib/gamification';
import { quietContacts } from '../src/lib/reminders';

test('Admin 2 demo recording guard matches only tesfutilahun66@gmail.com', () => {
  assert.equal(isDemoRecordingAccountEmail('tesfutilahun66@gmail.com'), true);
  assert.equal(isDemoRecordingAccountEmail('  TesfuTilahun66@GMAIL.COM '), true);
  assert.equal(isDemoRecordingAccountEmail('tesfutilahun33@gmail.com'), false);
  assert.equal(isDemoRecordingAccountEmail('user@example.com'), false);
  assert.equal(isDemoRecordingAccountEmail(null), false);
});

test('Admin 2 demo showcase builds full-feature Ethiopian dataset safe from legacy cleanup', () => {
  const fixedNow = new Date('2026-12-10T10:30:00+03:00');
  const bundle = buildAdmin2DemoShowcase(fixedNow);

  assert.ok(bundle.calls.length >= 35, 'should include rich multi-week call history');
  assert.ok(Object.keys(bundle.contacts).length >= 8, 'should include saved Ethiopian contacts');
  assert.equal(bundle.scheduledCalls.length, 2);
  assert.equal(bundle.voiceBundles.sim1.enabled, true);
  assert.equal(bundle.voiceBundles.sim2.enabled, true);

  // Must never be mistaken for legacy sample records stripped on hydration
  assert.equal(bundle.calls.some((c) => isLegacySampleCall(c)), false);
  assert.equal(
    Object.values(bundle.contacts).some((p) => isLegacySampleContactProfile(p)),
    false,
  );
  assert.equal(
    bundle.scheduledCalls.some((s) => isLegacySampleScheduledCall(s)),
    false,
  );

  // Includes Dual-SIM, Ride 8294, Yango 8610, unanswered outgoing & missed calls
  assert.equal(bundle.calls.some((c) => c.sim === 'SIM 1'), true);
  assert.equal(bundle.calls.some((c) => c.sim === 'SIM 2'), true);
  assert.equal(bundle.calls.some((c) => c.number === '8294'), true);
  assert.equal(bundle.calls.some((c) => c.number === '8610'), true);
  assert.equal(bundle.calls.some((c) => c.direction === 'outgoing' && c.duration === 0), true);
  assert.equal(bundle.calls.some((c) => c.direction === 'missed'), true);

  // Includes a birthday today for Wishes showcase
  const todayBday = Object.values(bundle.contacts).find(
    (c) => c.birthday && c.birthday.month === 12 && c.birthday.day === 10,
  );
  assert.ok(todayBday?.name.includes('Selamawit'));

  // Unlocks Dual Streaks (Mom 7+ day streak + 1 hr talk milestone) & Quiet Contacts
  const statusMap = computeContactStatuses(bundle.calls, bundle.contacts, 10, fixedNow.getTime());
  const momStatus = Object.values(statusMap).find((s) => s.displayName.includes('Mom'));
  assert.ok(momStatus, 'Mom contact status should exist');
  assert.ok(momStatus.currentStreak >= 7, `expected >= 7 day streak, got ${momStatus.currentStreak}`);
  assert.ok(momStatus.totalTalkSeconds >= 3600, 'expected >= 1 hr total talk time');

  const quiet = quietContacts(bundle.calls, fixedNow, 45);
  assert.ok(quiet.length >= 1, 'should include at least one quiet contact for Reconnect tab');
});

test('Admin 2 recording shot list covers 8 structured sections', () => {
  assert.equal(DEMO_RECORDING_SCENE_PLAN.length, 8);
  const text = buildDemoScenePlanClipboardText();
  assert.ok(text.includes('Admin 2 Screen Recording Plan'));
  assert.ok(text.includes('Ride (8294)'));
});
