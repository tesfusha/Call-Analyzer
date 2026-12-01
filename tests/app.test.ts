import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  buildAmharicSsml,
  convertAmharicNumbersAndAcronymsToFidel,
  numberToAmharicWords,
  polishAmharicForExpressiveTts,
} from '@/src/lib/amharicTtsPolish';
import {
  ADMIN_RELEASE_NOTES,
  APP_TELEGRAM_URL,
  APP_VERSION_CODE,
  APP_VERSION_NAME,
  LATEST_RELEASE_NOTES,
} from '@/src/lib/appInfo';
import {
  CLOUD_CALL_SYNC_BATCH_SIZE,
  CLOUD_CALL_SYNC_COMMIT_MAX_BYTES,
  CLOUD_CALL_SYNC_COMMIT_MAX_OPS,
  CLOUD_CALL_SYNC_MAX_BATCHES,
  CLOUD_CALL_SYNC_MAX_CALLS,
  CLOUD_CALL_SYNC_MAX_DOC_BYTES,
  chunkCallsForCloud,
  partitionCommitWaves,
} from '@/src/lib/callLogCloudSync';
import { clusterConsecutiveCalls, filterCalls, groupCalls } from '@/src/lib/calls';
import { syncNativeCallLogIncremental } from '@/src/lib/capacitor';
import {
  countLinkedNumbersByName,
  findSiblingContactProfiles,
  getContactKey,
  groupSavedContactsByPerson,
  parseCsvContacts,
  parseVCardContacts,
  resolveLinkedContactPhones,
  summarizeLinkedPhoneCalls,
} from '@/src/lib/contacts';
import {
  detectCarrier,
  estimateCallCostEtb,
  normaliseEthPhone,
  type TariffConfig,
} from '@/src/lib/ethiopia';
import {
  getEthiopianMonthName,
  toEthiopianDate,
  toGregorianDate,
} from '@/src/lib/ethiopianCalendar';
import { buildVersionedBackupJson, callsToCsv } from '@/src/lib/export';
import { initials, isPhoneLikeName } from '@/src/lib/format';
import {
  applyDailyAppOpen,
  computeContactStatuses,
  eatDateDiffDays,
  getEffectiveStreak,
  toEatDateString,
} from '@/src/lib/gamification';
import { matchHelpFaq, searchHelpFaqs } from '@/src/lib/helpBotFaq';
import {
  buildImportPreview,
  CURRENT_BACKUP_SCHEMA_VERSION,
  parseBackupImport,
  parseCallImport,
} from '@/src/lib/import';
import {
  PROMO_MIN_SYNCED_SCENE_SEC,
  buildAutoPromoScript,
  buildInteractiveEnglishSceneScripts,
  computeSyncedSceneDuration,
  parseEnglishDuoTurns,
  parseSceneScriptLines,
} from '@/src/lib/promoAudio';
import {
  buildPromoQrMatrix,
  buildPromoSfxTimeline,
  buildSocialPostCaption,
  formatPromoQrDisplayLabel,
  getActiveCaptionCue,
  sanitizePromoQrUrl,
  stripNarrationCueTags,
} from '@/src/lib/promoKit';
import {
  PROMO_STORIES,
  getStoryScenePromoCopy,
} from '@/src/lib/promoStories';
import { quietContactsAnalysis, typicalIntervalDays } from '@/src/lib/reminders';
import {
  formatScheduledCountdown,
  parseDateTimeLocalValue,
  toDateTimeLocalValue,
} from '@/src/lib/schedule';
import {
  getPinLockoutDelayMs,
  hashPin,
  isValidPinHash,
  sanitizeSocialUsername,
  verifyPin,
} from '@/src/lib/security';
import { computePeriodBreakdown, computeTotals, contactStats } from '@/src/lib/stats';
import { parseUpdateManifest } from '@/src/lib/updateChecker';
import type { CallRecord, ContactProfile, StreakRecord } from '@/src/types/call';

const ROOT = process.cwd();

function makeCall(overrides: Partial<CallRecord> = {}): CallRecord {
  return {
    id: 'call-1',
    number: '+251941505775',
    name: 'Melek',
    direction: 'outgoing',
    sim: 'SIM 1',
    timestamp: Date.UTC(2026, 2, 15, 10, 0, 0),
    duration: 120,
    note: null,
    tag: null,
    ...overrides,
  };
}

test('ethiopian phone normalisation and carrier detection handle ETC, Safaricom, landline, and international', () => {
  assert.equal(normaliseEthPhone('+251 941 505 775'), '0941505775');
  assert.equal(normaliseEthPhone('00251712345678'), '0712345678');
  assert.equal(normaliseEthPhone('911248890'), '0911248890');
  assert.equal(normaliseEthPhone('+1 (415) 555-0199'), '+14155550199');

  assert.equal(detectCarrier('+251941505775'), 'ETC');
  assert.equal(detectCarrier('0712345678'), 'SFC');
  assert.equal(detectCarrier('0115512233'), 'Landline');
  assert.equal(detectCarrier('+447911123456'), 'International / Other');
});

test('tariff billing estimates outgoing cost for per-second and per-minute modes and ignores non-outgoing', () => {
  const perSecond: TariffConfig = {
    sim1RatePerMin: 0.6,
    sim2RatePerMin: 0.9,
    billingMode: 'per-second',
    monthlyBudgetEtb: 500,
  };
  const perMinute: TariffConfig = {
    ...perSecond,
    billingMode: 'per-minute',
  };

  assert.equal(estimateCallCostEtb({ direction: 'outgoing', duration: 90, sim: 'SIM 1' }, perSecond), 0.9);
  assert.equal(estimateCallCostEtb({ direction: 'outgoing', duration: 61, sim: 'SIM 1' }, perMinute), 1.2);
  assert.equal(estimateCallCostEtb({ direction: 'outgoing', duration: 60, sim: 'SIM 2' }, perSecond), 0.9);
  assert.equal(estimateCallCostEtb({ direction: 'incoming', duration: 300, sim: 'SIM 1' }, perSecond), 0);
  assert.equal(estimateCallCostEtb({ direction: 'missed', duration: 0, sim: 'SIM 1' }, perSecond), 0);
});

test('call filtering, grouping, clustering, and totals aggregate consistently across number formats', () => {
  const baseTs = Date.UTC(2026, 2, 15, 12, 0, 0);
  const calls: CallRecord[] = [
    makeCall({ id: 'c1', number: '+251941505775', name: 'Melek', direction: 'outgoing', duration: 60, timestamp: baseTs }),
    makeCall({ id: 'c2', number: '0941505775', name: 'Melek', direction: 'outgoing', duration: 45, timestamp: baseTs - 60_000 }),
    makeCall({ id: 'c3', number: '0712345678', name: 'Dawit Bekele', direction: 'incoming', duration: 180, tag: 'Work', timestamp: baseTs - 120_000 }),
    makeCall({ id: 'c4', number: '0922310442', name: 'Sara', direction: 'missed', duration: 0, note: 'urgent callback', timestamp: baseTs - 86_400_000 }),
  ];

  // Searching local format matches +2519... call
  assert.equal(filterCalls(calls, '0941505775').length, 2);
  // Fuzzy name typo tolerance (editDistance <= 2)
  assert.equal(filterCalls(calls, 'Melec').length, 2);
  // Note & tag match
  assert.equal(filterCalls(calls, 'urgent').length, 1);
  assert.equal(filterCalls(calls, 'Work').length, 1);

  const clusters = clusterConsecutiveCalls(calls, getContactKey);
  assert.equal(clusters.length, 3);
  assert.equal(clusters[0].calls.length, 2);
  assert.equal(clusters[0].totalDuration, 105);

  const sections = groupCalls(calls);
  assert.equal(sections.length, 2);

  const totals = computeTotals(calls);
  assert.equal(totals.totalCalls, 4);
  assert.equal(totals.outgoingCount, 2);
  assert.equal(totals.incomingCount, 1);
  assert.equal(totals.missedCount, 1);
  assert.equal(totals.totalDuration, 285);
  assert.equal(totals.avgDuration, 95); // 285 / 3 answered
  assert.equal(totals.uniqueContacts, 4);
});

test('ethiopian calendar converts known Enkutatash and Pagume boundary dates accurately', () => {
  // Gregorian 2024-09-11 is Ethiopian 2017-01-01 (Meskerem 1, 2017)
  const enkutatash = toEthiopianDate(new Date(2024, 8, 11));
  assert.deepEqual(enkutatash, { year: 2017, month: 1, day: 1 });
  assert.equal(getEthiopianMonthName(1, 'english'), 'Meskerem');

  // Round-trip back to Gregorian
  const gc = toGregorianDate(2017, 1, 1);
  assert.deepEqual(gc, { year: 2024, month: 9, day: 11 });

  // Pagume 5, 2017 -> 2025-09-10
  const pagumeEnd = toEthiopianDate(new Date(2025, 8, 10));
  assert.deepEqual(pagumeEnd, { year: 2017, month: 13, day: 5 });
  assert.equal(getEthiopianMonthName(13, 'english'), 'Pagume');
});

test('gamification EAT timezone, daily streak progression, reset, and contact streaks calculate properly', () => {
  // 2026-03-15 22:00 UTC is 2026-03-16 01:00 EAT (UTC+3)
  const lateUtcMs = Date.UTC(2026, 2, 15, 22, 0, 0);
  assert.equal(toEatDateString(lateUtcMs), '2026-03-16');
  assert.equal(eatDateDiffDays('2026-03-15', '2026-03-18'), 3);

  const day1Ms = Date.UTC(2026, 2, 10, 9, 0, 0);
  const day2Ms = Date.UTC(2026, 2, 11, 9, 0, 0);
  const day4Ms = Date.UTC(2026, 2, 13, 9, 0, 0);

  const emptyStreak: StreakRecord = {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    totalActiveDays: 0,
  };

  const open1 = applyDailyAppOpen(emptyStreak, [], day1Ms);
  assert.equal(open1.streaks.currentStreak, 1);
  assert.equal(open1.changed, true);

  // Re-opening same EAT day does not double-award points
  const open1Again = applyDailyAppOpen(open1.streaks, open1.history, day1Ms + 3_600_000);
  assert.equal(open1Again.addedPoints.length, 0);
  assert.equal(open1Again.streaks.currentStreak, 1);

  // Consecutive EAT day increments streak
  const open2 = applyDailyAppOpen(open1.streaks, open1.history, day2Ms);
  assert.equal(open2.streaks.currentStreak, 2);
  assert.equal(open2.streaks.longestStreak, 2);

  // Skipping day 3 resets currentStreak to 1 while preserving longestStreak
  const open4 = applyDailyAppOpen(open2.streaks, open2.history, day4Ms);
  assert.equal(open4.streaks.currentStreak, 1);
  assert.equal(open4.streaks.longestStreak, 2);

  // Effective streak after missed day reports 0 active current streak
  const stale = getEffectiveStreak(open2.streaks, day4Ms);
  assert.equal(stale.currentStreak, 0);
  assert.equal(stale.longestStreak, 2);

  // Contact streak status across 3 consecutive EAT days (09:00 EAT each day)
  const contactCalls: CallRecord[] = [
    makeCall({ id: 'cs1', number: '0911000111', direction: 'outgoing', duration: 60, timestamp: Date.UTC(2026, 2, 11, 6, 0, 0) }),
    makeCall({ id: 'cs2', number: '0911000111', direction: 'incoming', duration: 45, timestamp: Date.UTC(2026, 2, 12, 6, 0, 0) }),
    makeCall({ id: 'cs3', number: '+251911000111', direction: 'outgoing', duration: 90, timestamp: Date.UTC(2026, 2, 13, 6, 0, 0) }),
  ];
  const statuses = computeContactStatuses(contactCalls, {}, 15, Date.UTC(2026, 2, 13, 12, 0, 0));
  const status = statuses['0911000111'];
  assert.ok(status);
  assert.equal(status.currentStreak, 3);
  assert.equal(status.longestStreak, 3);
  assert.equal(status.totalConnectedDays, 3);
});

test('security PIN hashing, verification, lockout backoff, and social username sanitization', async () => {
  const hash = await hashPin('2580');
  assert.equal(isValidPinHash(hash), true);
  assert.equal(await verifyPin('2580', hash), true);
  assert.equal(await verifyPin('1234', hash), false);
  assert.equal(await verifyPin('abcd', hash), false);
  assert.equal(isValidPinHash('invalid-hash'), false);

  await assert.rejects(() => hashPin('123'));

  assert.equal(getPinLockoutDelayMs(4), 0);
  assert.equal(getPinLockoutDelayMs(5), 30_000);
  assert.equal(getPinLockoutDelayMs(6), 60_000);
  assert.equal(getPinLockoutDelayMs(7), 300_000);
  assert.equal(getPinLockoutDelayMs(10), 900_000);

  assert.equal(sanitizeSocialUsername('@callanalyzer_eth'), 'callanalyzer_eth');
  assert.equal(sanitizeSocialUsername('https://t.me/callanalyzer_eth/'), 'callanalyzer_eth');
});

test('CSV export/import and versioned JSON backup round-trip without duplicate calls', () => {
  const baseTs = Date.UTC(2026, 2, 14, 15, 30, 0);
  const originalCalls: CallRecord[] = [
    makeCall({ id: 'b1', number: '0941505775', name: 'Melek', direction: 'outgoing', duration: 125, note: 'Dinner, 7pm', tag: 'Family', timestamp: baseTs }),
    makeCall({ id: 'b2', number: '0712345678', name: 'Dawit', direction: 'incoming', duration: 64, timestamp: baseTs - 3_600_000 }),
  ];

  const csv = callsToCsv(originalCalls);
  const csvResult = parseCallImport(csv, 'calls.csv');
  assert.equal(csvResult.invalid, 0);
  assert.equal(csvResult.calls.length, 2);
  assert.equal(csvResult.calls[0].note, 'Dinner, 7pm');

  const backupJson = buildVersionedBackupJson({
    calls: originalCalls,
    tags: ['Family', 'VIP'],
    streaks: { currentStreak: 4, longestStreak: 7, lastActiveDate: '2026-03-14', totalActiveDays: 12 },
  });
  const pkg = parseBackupImport(backupJson, 'backup.json');
  assert.equal(pkg.isBackup, true);
  assert.equal(pkg.schemaVersion, CURRENT_BACKUP_SCHEMA_VERSION);
  assert.equal(pkg.calls.length, 2);
  assert.deepEqual(pkg.tags, ['Family', 'VIP']);
  assert.equal(pkg.streaks?.longestStreak, 7);

  // Preview against existing calls identifies duplicates without inflating newCallsCount
  const preview = buildImportPreview('backup.json', pkg, {
    calls: originalCalls,
    contacts: {},
    availableTags: ['Family'],
    scheduledCalls: [],
  });
  assert.equal(preview.duplicateCallsCount, 2);
  assert.equal(preview.newCallsCount, 0);
  assert.equal(preview.newTagsCount, 1); // VIP
});

test('quiet contacts rhythm detection identifies overdue vs dormant contacts', () => {
  const now = new Date(Date.UTC(2026, 3, 20, 12, 0, 0));
  const day = 86_400_000;
  // Answered calls 34, 30, 26, 22 days ago -> interval 4 days, overdue by 22 days
  const calls: CallRecord[] = [
    makeCall({ id: 'q1', number: '0911223344', name: 'Abel', direction: 'outgoing', duration: 120, timestamp: now.getTime() - 34 * day }),
    makeCall({ id: 'q2', number: '0911223344', name: 'Abel', direction: 'incoming', duration: 110, timestamp: now.getTime() - 30 * day }),
    makeCall({ id: 'q3', number: '0911223344', name: 'Abel', direction: 'outgoing', duration: 95, timestamp: now.getTime() - 26 * day }),
    makeCall({ id: 'q4', number: '0911223344', name: 'Abel', direction: 'incoming', duration: 80, timestamp: now.getTime() - 22 * day }),
  ];

  assert.equal(typicalIntervalDays(calls), 4);
  const analysis = quietContactsAnalysis(calls, { now });
  assert.equal(analysis.active.length, 1);
  assert.equal(analysis.active[0].typicalIntervalDays, 4);
  assert.equal(analysis.active[0].isDormant, false);
});

test('help bot FAQ matcher resolves key topics, greetings, and search results', () => {
  const biometric = matchHelpFaq('how do i enable fingerprint auto lock?');
  assert.ok(biometric.matched);
  assert.match(biometric.matched.id, /pin-lock|biometric|security/i);

  const fonts = matchHelpFaq('modern fonts appearance');
  assert.ok(fonts.matched);
  assert.equal(fonts.matched.category, 'appearance');

  const greeting = matchHelpFaq('hello');
  assert.equal(greeting.isGreeting, true);
  assert.ok(greeting.related.length >= 3);

  const hits = searchHelpFaqs('ethiopian calendar', 5);
  assert.ok(hits.length > 0);
});

test('update manifest validator rejects insecure HTTP URLs and accepts valid HTTPS manifest', () => {
  assert.equal(
    parseUpdateManifest({
      versionCode: 20,
      versionName: '1.0.9',
      apkUrl: 'http://example.com/app.apk',
      notes: 'insecure',
    }),
    null,
  );
  const valid = parseUpdateManifest({
    versionCode: 20,
    versionName: '1.0.9',
    apkUrl: 'https://youthful-limiter-kjk7s.web.app/downloads/call-analyzer-eth-1.0.9.apk',
    notes: 'Release 1.0.9',
    mandatory: false,
  });
  assert.ok(valid);
  assert.equal(valid.versionCode, 20);
  assert.equal(valid.versionName, '1.0.9');
});

test('release v1.0.9 Build 20 versions and Telegram URL stay synchronized across app, package, Android, and version.json', () => {
  assert.equal(APP_VERSION_NAME, '1.0.9');
  assert.equal(APP_VERSION_CODE, 20);
  assert.equal(APP_TELEGRAM_URL, 'https://t.me/callanalyzer_eth');

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')) as {
    version: string;
  };
  assert.equal(pkg.version, '1.0.9');

  const gradle = fs.readFileSync(path.join(ROOT, 'android/app/build.gradle'), 'utf8');
  assert.match(gradle, /\bversionCode\s+20\b/);
  assert.match(gradle, /\bversionName\s+"1\.0\.9"/);

  const versionJson = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public/version.json'), 'utf8'),
  ) as {
    versionCode: number;
    versionName: string;
    apkUrl: string;
    notes: string;
  };
  assert.equal(versionJson.versionCode, 20);
  assert.equal(versionJson.versionName, '1.0.9');
  assert.match(versionJson.apkUrl, /^https:\/\/.*1\.0\.9\.apk$/);
  assert.equal(/promo/i.test(versionJson.notes), false);

  for (const note of LATEST_RELEASE_NOTES) {
    assert.equal(/promo/i.test(`${note.id} ${note.title} ${note.detail}`), false);
  }
  assert.ok(ADMIN_RELEASE_NOTES.some((note) => /promo/i.test(note.title)));
});

test('contact avatar initials handle named contacts and suppress +2 / digits for phone-only numbers', () => {
  assert.equal(initials('Abel', '+251911223344'), 'AB');
  assert.equal(initials('Abel Tesfaye', '+251911223344'), 'AT');
  assert.equal(initials('Amane', '0922334455'), 'AM');

  // Phone-only entries must NEVER show "+2" or digits
  assert.equal(initials('+251941505775', '+251941505775'), '');
  assert.equal(initials('0941505775', '+251941505775'), '');
  assert.equal(initials(null, '+251941505775'), '');
  assert.equal(initials('Unknown', '0911223344'), '');
  assert.equal(initials('*804#', '*804#'), '');

  assert.equal(isPhoneLikeName('+251941505775', '+251941505775'), true);
  assert.equal(isPhoneLikeName('Abel', '+251911223344'), false);
});

test('multi-number contacts like Amane with two phones are preserved in vCard, CSV, and sibling linking', () => {
  const vcf = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:Amane',
    'TEL;TYPE=CELL:+251911223344',
    'TEL;TYPE=WORK:0712345678',
    'END:VCARD',
  ].join('\n');

  const vcardProfiles = parseVCardContacts(vcf);
  assert.equal(vcardProfiles.length, 2);
  assert.equal(vcardProfiles[0].name, 'Amane');
  assert.equal(vcardProfiles[1].name, 'Amane');
  assert.deepEqual(
    vcardProfiles.map((p) => p.key),
    ['0911223344', '0712345678'],
  );

  const csv = [
    'Name,Phone 1 - Value,Phone 2 - Value',
    'Amane,+251911223344,0712345678',
    'Abel,0945001872,',
  ].join('\n');
  const csvProfiles = parseCsvContacts(csv);
  assert.equal(csvProfiles.length, 3);
  assert.deepEqual(
    csvProfiles.filter((p) => p.name === 'Amane').map((p) => p.key),
    ['0911223344', '0712345678'],
  );

  const map = Object.fromEntries(csvProfiles.map((p) => [p.key, p]));
  const siblings = findSiblingContactProfiles(map, '0911223344', 'Amane');
  assert.equal(siblings.length, 1);
  assert.equal(siblings[0].key, '0712345678');

  const counts = countLinkedNumbersByName(csvProfiles);
  assert.equal(counts.get('amane'), 2);
  assert.equal(counts.get('abel'), 1);
});

test('Android App Shortcuts XML, manifest registration, labels, and vector icons are wired cleanly', () => {
  const manifest = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/AndroidManifest.xml'),
    'utf8',
  );
  assert.match(manifest, /android:name="android\.app\.shortcuts"/);
  assert.match(manifest, /android:resource="@xml\/shortcuts"/);

  const shortcutsXml = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/res/xml/shortcuts.xml'),
    'utf8',
  );
  const stringsXml = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/res/values/strings.xml'),
    'utf8',
  );

  for (const id of ['reminders', 'analytics', 'usage', 'calendar']) {
    assert.match(shortcutsXml, new RegExp(`android:shortcutId="shortcut_${id}"`));
    assert.match(shortcutsXml, new RegExp(`callanalyzer://shortcut/${id}`));
    assert.match(stringsXml, new RegExp(`name="shortcut_${id}_short"`));
    assert.match(stringsXml, new RegExp(`name="shortcut_${id}_long"`));
    assert.equal(
      fs.existsSync(
        path.join(ROOT, `android/app/src/main/res/drawable/ic_shortcut_${id}.xml`),
      ),
      true,
    );
  }
});

test('promo voice-to-video sync maps one script line per scene and calculates padded scene durations', () => {
  const scenes = ['hook', 'tariffs', 'calendar', 'privacy'];
  const amScript = buildAutoPromoScript(scenes, 'am');
  const parsed = parseSceneScriptLines(amScript, scenes);
  assert.ok(parsed);
  assert.equal(parsed.length, 4);

  // Supports optional numbering and ignores blank lines
  const numbered = parsed.map((line, i) => `${i + 1}. ${line}`).join('\n\n');
  const parsedNumbered = parseSceneScriptLines(numbered, scenes);
  assert.deepEqual(parsedNumbered, parsed);

  // Freeform paragraph falls back cleanly to null (duration-synced mode)
  assert.equal(parseSceneScriptLines('Single paragraph narration without line breaks.', scenes), null);

  // Short clips respect minimum scene duration; longer clips expand with lead-in + tail breath
  assert.equal(computeSyncedSceneDuration(1.2), PROMO_MIN_SYNCED_SCENE_SEC);
  assert.equal(computeSyncedSceneDuration(4.5), 5.02);
});

test('storytelling scenarios expose 5 4-act stories with synced Amharic and English narration scripts', () => {
  assert.deepEqual(
    PROMO_STORIES.map((story) => story.id),
    ['interview', 'birthday', 'emergency', 'quietSelam', 'holiday'],
  );

  for (const story of PROMO_STORIES) {
    assert.equal(story.scenes.length, 4);
    const sceneIds = story.scenes.map((scene) => scene.id);

    for (const scene of story.scenes) {
      const copy = getStoryScenePromoCopy(scene.id, '');
      assert.ok(copy.kicker.length > 0);
      assert.ok(copy.title.length > 0);
      assert.ok(copy.subtitle.length > 0);
      assert.ok(copy.bullet1.length > 0);
      assert.ok(copy.bullet2.length > 0);
    }

    const amLines = parseSceneScriptLines(buildAutoPromoScript(sceneIds, 'am'), sceneIds);
    const enLines = parseSceneScriptLines(buildAutoPromoScript(sceneIds, 'en'), sceneIds);
    assert.ok(amLines);
    assert.ok(enLines);
    assert.equal(amLines.length, 4);
    assert.equal(enLines.length, 4);

    // Verify Free Interactive English Duo & Solo scripts map every act with 2-speaker Host/CoHost dialogue
    const duoScripts = buildInteractiveEnglishSceneScripts(sceneIds, 'duo');
    const soloScripts = buildInteractiveEnglishSceneScripts(sceneIds, 'solo');
    for (const sid of sceneIds) {
      assert.ok(soloScripts[sid].length > 10);
      const turns = parseEnglishDuoTurns(duoScripts[sid]);
      assert.equal(turns.length, 2);
      assert.equal(turns[0].speaker, 'Host');
      assert.equal(turns[1].speaker, 'CoHost');
    }
  }
});

test('promo kit builds clean synced captions, UI SFX timelines, scannable QR matrices, and social post captions', () => {
  // 1. Burned-in caption tag stripping & duo chunk timing
  assert.equal(
    stripNarrationCueTags('CoHost: <laugh> |yeah| One tap dials 907 immediately!'),
    'One tap dials 907 immediately!',
  );
  const duoLine =
    'Host: Monday at 2:15 PM — Ethio Tech HR called! || CoHost: <gasp> |yeah| Tap Schedule right away.';
  const firstCue = getActiveCaptionCue(duoLine, 0.18);
  const secondCue = getActiveCaptionCue(duoLine, 0.82);
  assert.ok(firstCue && secondCue);
  assert.equal(firstCue.speaker, 'Host');
  assert.equal(secondCue.speaker, 'CoHost');
  assert.ok(!secondCue.text.includes('<gasp>') && !secondCue.text.includes('|yeah|'));

  // 2. Subtle phone UI SFX timeline alignment
  const sfx = buildPromoSfxTimeline([
    { id: 'story_interview_call', startSec: 0, durationSec: 4 },
    { id: 'story_interview_cta', startSec: 4, durationSec: 4 },
    { id: 'privacy', startSec: 8, durationSec: 4 },
  ]);
  assert.ok(sfx.some((ev) => ev.kind === 'ring' && ev.timeSec < 4));
  assert.ok(sfx.some((ev) => ev.kind === 'success' && ev.timeSec >= 4 && ev.timeSec < 8));
  assert.ok(sfx.filter((ev) => ev.kind === 'tap' && ev.timeSec >= 8).length >= 4);

  // 3. Strict https-only QR sanitization & synchronous scannable matrix generation
  assert.equal(sanitizePromoQrUrl('javascript:alert(1)'), null);
  assert.equal(sanitizePromoQrUrl('http://insecure.example.com'), null);
  assert.equal(sanitizePromoQrUrl('t.me/callanalyzer_eth'), 'https://t.me/callanalyzer_eth');
  assert.equal(formatPromoQrDisplayLabel('https://t.me/callanalyzer_eth/'), 't.me/callanalyzer_eth');
  const qr = buildPromoQrMatrix(APP_TELEGRAM_URL);
  assert.ok(qr && qr.size >= 21 && qr.data.length === qr.size * qr.size);
  assert.ok(qr.data.some((v) => v === 1));

  // 4. Ready-to-post social captions & Ethiopian hashtags for all stories + feature tour
  for (const story of PROMO_STORIES) {
    const captionBoth = buildSocialPostCaption({
      contentType: 'story',
      storyId: story.id,
      ctaText: 'Download Free for Android',
      downloadUrl: APP_TELEGRAM_URL,
      socialHandle: '@callanalyzer_eth',
      lang: 'both',
    });
    assert.match(captionBoth, /#CallAnalyzerETH/);
    assert.match(captionBoth, /https:\/\/t\.me\/callanalyzer_eth/);
  }
  const featureCaptionEn = buildSocialPostCaption({
    contentType: 'features',
    storyId: 'interview',
    ctaText: 'Download Now',
    downloadUrl: APP_TELEGRAM_URL,
    socialHandle: '@callanalyzer_eth',
    lang: 'en',
  });
  assert.match(featureCaptionEn, /Ethio Telecom/);
  assert.match(featureCaptionEn, /#EthioTelecom/);
});

test('Amharic TTS expressiveness engine converts numbers/acronyms to pure Fidel, adds pacing punctuation, and builds SSML', () => {
  assert.equal(numberToAmharicWords(991), 'ዘጠኝ መቶ ዘጠና አንድ');
  assert.equal(numberToAmharicWords(2018), 'ሁለት ሺህ አሥራ ስምንት');
  assert.equal(numberToAmharicWords(50), 'ሃምሳ');

  const fidel = convertAmharicNumbersAndAcronymsToFidel('በPDF እና USSD 907 በ50%');
  assert.ok(!/[A-Za-z0-9]/.test(fidel));
  assert.match(fidel, /ፒ ዲ ኤፍ/);
  assert.match(fidel, /ዩ ኤስ ኤስ ዲ/);
  assert.match(fidel, /ዘጠኝ መቶ ሰባት/);
  assert.match(fidel, /ሃምሳ በመቶ/);

  const polished = polishAmharicForExpressiveTts(
    'ይህ ታሪክ በጣም ጥሩ ነው ግን እንዴት ሊሆን ቻለ፧',
    'expressive',
  );
  assert.match(polished, /በጣኣም/);
  assert.match(polished, /፣ ግን\.\.\./);
  assert.ok(polished.endsWith('?'));

  const ssml = buildAmharicSsml('መስመር አንድ\nመስመር ሁለት', 'dramatic');
  assert.match(ssml, /^<speak>/);
  assert.match(ssml, /<prosody rate="-8%" pitch="-2st">/);
  assert.match(ssml, /<break time="650ms"\/>/);
  assert.match(ssml, /<\/speak>$/);
});

test('test versions and notification testers live in Admin Test tab and are removed from normal user pages', () => {
  const settingsSrc = fs.readFileSync(path.join(ROOT, 'src/components/SettingsTab.tsx'), 'utf8');
  assert.equal(/Test now|Test 10s|sendTestAlertNotification/.test(settingsSrc), false);

  const remindersSrc = fs.readFileSync(path.join(ROOT, 'src/components/RemindersModal.tsx'), 'utf8');
  assert.equal(/Test alert|sendTestAlertNotification/.test(remindersSrc), false);

  const welcomeSrc = fs.readFileSync(path.join(ROOT, 'src/components/WelcomeHero.tsx'), 'utf8');
  assert.match(welcomeSrc, /isAdmin\s*\?\s*rawDesignVersion\s*:\s*'v1\.0\.3'/);

  const callsCtxSrc = fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8');
  assert.match(callsCtxSrc, /sendTestAlertNotification[\s\S]*if \(!isAdminRef\.current\) return false;/);

  const adminSrc = fs.readFileSync(path.join(ROOT, 'src/components/AdminTab.tsx'), 'utf8');
  assert.match(adminSrc, /key:\s*'test'\s*as\s*AdminCategory/);
  assert.match(adminSrc, /UI Test Versions \(Admin Only\)/);
  assert.match(adminSrc, /Notification Icon & Deep-Link Tester/);
});

test('Android NativeThemeBars plugin avoids shadowing Capacitor SystemBars and enforces clean Light/Dark bars without scrims', () => {
  const legacyPath = path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/system/SystemBarsPlugin.kt');
  assert.equal(fs.existsSync(legacyPath), false);

  const pluginPath = path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/system/NativeThemeBarsPlugin.kt');
  const pluginSrc = fs.readFileSync(pluginPath, 'utf8');
  assert.match(pluginSrc, /@CapacitorPlugin\(name\s*=\s*"NativeThemeBars"\)/);
  assert.match(pluginSrc, /window\.decorView\.setBackgroundColor\(color\)/);
  assert.match(pluginSrc, /isAppearanceLightStatusBars\s*=\s*!isDark/);
  assert.match(pluginSrc, /isAppearanceLightNavigationBars\s*=\s*!isDark/);
  assert.match(pluginSrc, /isStatusBarContrastEnforced\s*=\s*false/);
  assert.match(pluginSrc, /isNavigationBarContrastEnforced\s*=\s*false/);
  assert.match(pluginSrc, /applySavedOrSystemDefault/);
  assert.match(pluginSrc, /persistBars/);

  const stylesSrc = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/res/values/styles.xml'),
    'utf8',
  );
  assert.match(stylesSrc, /windowTranslucentStatus">false/);
  assert.match(stylesSrc, /windowTranslucentNavigation">false/);
  assert.match(stylesSrc, /enforceNavigationBarContrast[\s\S]*?>false</);

  const mainActivitySrc = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/MainActivity.kt'),
    'utf8',
  );
  assert.match(mainActivitySrc, /registerPlugin\(NativeThemeBarsPlugin::class\.java\)/);
  assert.match(mainActivitySrc, /NativeThemeBarsPlugin\.applySavedOrSystemDefault\(this\)/);
  assert.equal(/SystemBarsPlugin/.test(mainActivitySrc), false);

  const capConfigSrc = fs.readFileSync(path.join(ROOT, 'capacitor.config.ts'), 'utf8');
  assert.match(capConfigSrc, /SystemBars:\s*\{[\s\S]*insetsHandling:\s*'css'/);

  const capacitorHelperSrc = fs.readFileSync(path.join(ROOT, 'src/lib/capacitor.ts'), 'utf8');
  assert.match(capacitorHelperSrc, /systemBars\.setStyle/);
  assert.match(capacitorHelperSrc, /nativeThemeBars\.setBars/);
});

test('multi-number contacts (e.g. Abel with 3 phones) combine stats and per-phone breakdowns cleanly', () => {
  const mkProfile = (number: string, name: string, updatedAt = 1000): ContactProfile => ({
    key: getContactKey(number),
    number,
    name,
    tag: 'Friends',
    birthday: null,
    events: [],
    notes: '',
    updatedAt,
  });

  const contacts: Record<string, ContactProfile> = {
    [getContactKey('+251911111111')]: mkProfile('+251911111111', 'Abel', 100),
    [getContactKey('0922222222')]: mkProfile('0922222222', 'Abel', 200),
    [getContactKey('+251711333333')]: mkProfile('+251711333333', 'Abel', 300),
    [getContactKey('0933444444')]: mkProfile('0933444444', 'Sara', 150),
  };

  const calls: CallRecord[] = [
    makeCall({
      id: 'a1',
      number: '+251911111111',
      name: 'Abel',
      direction: 'incoming',
      duration: 120,
      timestamp: 1_000,
    }),
    makeCall({
      id: 'a2',
      number: '0922222222',
      name: '',
      direction: 'missed',
      duration: 0,
      timestamp: 2_000,
    }),
    makeCall({
      id: 'a3',
      number: '+251711333333',
      name: 'Abel',
      direction: 'outgoing',
      duration: 240,
      timestamp: 3_000,
    }),
    makeCall({
      id: 's1',
      number: '0933444444',
      name: 'Sara',
      direction: 'outgoing',
      duration: 60,
      timestamp: 2_500,
    }),
  ];

  const linked = resolveLinkedContactPhones('+251911111111', contacts, calls);
  assert.equal(linked.length, 3);

  const tariffs: TariffConfig = {
    sim1RatePerMin: 0.5,
    sim2RatePerMin: 0.55,
    billingMode: 'per-second',
    monthlyBudgetEtb: 0,
  };
  const perPhone = summarizeLinkedPhoneCalls(linked, calls, tariffs);
  assert.equal(perPhone.length, 3);
  assert.equal(perPhone.reduce((sum, p) => sum + p.totalCalls, 0), 3);
  assert.equal(perPhone.reduce((sum, p) => sum + p.totalDuration, 0), 360);
  assert.equal(perPhone.find((p) => p.key === getContactKey('+251711333333'))?.carrier, 'SFC');

  const groupedDir = groupSavedContactsByPerson(Object.values(contacts), calls);
  assert.equal(groupedDir.length, 2);
  const abelDir = groupedDir.find((g) => g.primary.name === 'Abel');
  assert.ok(abelDir);
  assert.equal(abelDir.profiles.length, 3);
  assert.equal(abelDir.totalCalls, 3);
  assert.equal(abelDir.totalDuration, 360);

  const aggregated = contactStats(calls, contacts);
  assert.equal(aggregated.length, 2);
  const abelStat = aggregated.find((s) => s.name === 'Abel');
  assert.ok(abelStat);
  assert.equal(abelStat.count, 3);
  assert.equal(abelStat.duration, 360);
  assert.equal(abelStat.numbers?.length, 3);

  const breakdown = computePeriodBreakdown(calls, calls, contacts);
  assert.equal(breakdown.topCaller?.name, 'Abel');
  assert.equal(breakdown.topCaller?.count, 3);
  assert.equal(breakdown.topCaller?.duration, 360);
  assert.equal(breakdown.mostCallers.length, 2);
  // Missed call on 0922222222 was returned on Abel's third phone (+251711333333)
  assert.equal(breakdown.missedCalls[0]?.returned, true);
});

test('Settings Contacts & Call History Backup section exposes Sync Call Logs to Web and Profile card hides it', () => {
  const settingsSrc = fs.readFileSync(path.join(ROOT, 'src/components/SettingsTab.tsx'), 'utf8');
  const backupMatch = /case 'backup':([\s\S]*?)case 'about':/.exec(settingsSrc);
  assert.ok(backupMatch, 'Could not locate backup section in SettingsTab.tsx');
  assert.match(backupMatch[1], /Sync Call Logs to Web/);
  assert.match(backupMatch[1], /setCallLogSyncEnabled/);

  const profileIdx = settingsSrc.indexOf('Edit profile');
  assert.ok(profileIdx > 0, 'Could not locate Profile card in SettingsTab.tsx');
  const profileTail = settingsSrc.slice(profileIdx);
  assert.doesNotMatch(profileTail, /Sync Call Logs to Web/);
});

test('scheduled call local datetime parsing preserves 15-minute local offsets accurately', () => {
  const base = new Date(2026, 10, 15, 14, 10, 0, 0).getTime();
  const in15Min = base + 15 * 60_000;
  const formatted = toDateTimeLocalValue(in15Min);
  assert.equal(formatted, '2026-11-15T14:25');
  assert.equal(parseDateTimeLocalValue(formatted), in15Min);
  assert.equal(formatScheduledCountdown(in15Min, base), 'In 15m');
  assert.equal(Number.isNaN(parseDateTimeLocalValue('not-a-date')), true);
});

test('closed-app scheduled call reminders include WorkManager backup, deduplication, and QuickSchedule local parsing', () => {
  const quickSchedSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/QuickScheduleModal.tsx'),
    'utf8',
  );
  assert.doesNotMatch(quickSchedSrc, /Date\.parse\(/);
  assert.match(quickSchedSrc, /parseDateTimeLocalValue/);

  const displayKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/notifications/AppNotificationDisplay.kt'),
    'utf8',
  );
  assert.match(displayKt, /ScheduledNotificationWorker\.enqueueBackup/);
  assert.match(displayKt, /deliverDueNotifications/);
  assert.match(displayKt, /rescheduleScheduleAlarms/);
  assert.match(displayKt, /com\.callanalyzer\.eth\.notif\.ALARM_/);

  const workerKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/notifications/ScheduledNotificationWorker.kt'),
    'utf8',
  );
  assert.match(workerKt, /ExistingWorkPolicy\.REPLACE/);
  assert.match(workerKt, /deliverDueNotifications/);

  const syncWorkerKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogSyncWorker.kt'),
    'utf8',
  );
  assert.match(syncWorkerKt, /deliverDueNotifications/);

  const pluginKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/notifications/AppNotificationsPlugin.kt'),
    'utf8',
  );
  assert.match(pluginKt, /getAlarmReliabilityStatus/);
  assert.match(pluginKt, /rescheduleScheduleAlarms/);
});

test('native and cloud call-log sync support well beyond 2,000 call logs with safe pagination', async () => {
  assert.ok(CLOUD_CALL_SYNC_MAX_CALLS >= 50_000);
  assert.ok(CLOUD_CALL_SYNC_MAX_BATCHES >= 250);

  const rulesSrc = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');
  assert.match(rulesSrc, /data\.batchIndex <= 249/);
  assert.match(rulesSrc, /data\.totalBatches <= 250/);

  const syncPluginKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogSyncPlugin.kt'),
    'utf8',
  );
  assert.match(syncPluginKt, /DEFAULT_SYNC_PAGE_SIZE = 500/);
  assert.match(syncPluginKt, /getLongArg\(call, "beforeId"\)/);

  // Mock 3,200 native call log rows (ordered DESC by _ID) and simulate a transient failure on page 2
  const totalNativeRows = 3200;
  const allRows = Array.from({ length: totalNativeRows }, (_, idx) => {
    const rawId = totalNativeRows - idx;
    return {
      id: `android_${rawId}`,
      rawId,
      number: `+251911${String(rawId).padStart(6, '0')}`,
      name: `Caller ${rawId}`,
      direction: rawId % 3 === 0 ? 'missed' : rawId % 2 === 0 ? 'outgoing' : 'incoming',
      sim: rawId % 2 === 0 ? 'SIM 1' : 'SIM 2',
      timestamp: 1_760_000_000_000 - idx * 60_000,
      duration: rawId % 3 === 0 ? 0 : 45,
    };
  });

  let callCount = 0;
  const prevWin = (globalThis as { window?: unknown }).window;
  (globalThis as { window?: unknown }).window = {
    Capacitor: {
      Plugins: {
        CallLogSync: {
          syncCallLog: async (opts: { beforeId?: number; limit?: number }) => {
            callCount += 1;
            if (callCount === 3) {
              throw new Error('Simulated IPC size error');
            }
            const limit = opts.limit ?? 500;
            const filtered =
              typeof opts.beforeId === 'number'
                ? allRows.filter((r) => r.rawId < opts.beforeId!)
                : allRows;
            const slice = filtered.slice(0, limit);
            return {
              calls: slice,
              returnedCallIds: [],
              lastWebSyncedId: 0,
              maxCallId: slice[0]?.rawId ?? 0,
              minCallId: slice[slice.length - 1]?.rawId ?? 0,
              hasMore: filtered.length > slice.length,
            };
          },
        },
      },
    },
  };

  try {
    const result = await syncNativeCallLogIncremental({ fullResync: true });
    assert.equal(result.calls.length, 3200);
    assert.equal(result.maxCallId, 3200);
    assert.equal(result.reachedPageCap, false);
  } finally {
    (globalThis as { window?: unknown }).window = prevWin;
  }
});

test('UserWorkspace firestore rules and legacy-compat fallback stay aligned across optional fields', () => {
  const rulesSrc = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');
  assert.match(rulesSrc, /'callLogSyncEnabled'/);
  assert.match(rulesSrc, /'bio'/);
  assert.match(rulesSrc, /'onlySavedContactsReminder'/);
  assert.match(rulesSrc, /'weeklyReconnectGoal'/);
  assert.match(rulesSrc, /data\.theme in \['dark', 'dark-gray', 'light'\]/);
  assert.match(rulesSrc, /function isValidUserWorkspaceCore\(data, userId\)/);
  assert.match(rulesSrc, /function isAllowedUserWorkspaceUpdate\(data, prev, userId\)/);
  assert.match(rulesSrc, /b\.size\(\) == 6/);
  assert.match(rulesSrc, /!\('voiceBundles' in changed\)/);

  const ctxSrc = fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8');
  assert.match(ctxSrc, /targeted-primary:updateDoc:ok/);
  assert.match(ctxSrc, /callLogSyncEnabled:\s*_omitCallLogSync/);
  assert.match(ctxSrc, /const allowedSnapKeys = new Set\(\[[\s\S]*?'callLogSyncEnabled'/);
  assert.match(ctxSrc, /pingProbe/);
});

test('chunkCallsForCloud and partitionCommitWaves prevent Firestore 1MiB doc & 10MiB commit bottlenecks past 2,000 calls', () => {
  // Build 4,200 calls with heavy UTF-8 Amharic names and long notes
  const heavyCalls = Array.from({ length: 4_200 }, (_, i) => ({
    id: `android_${i + 1}`,
    number: `+251911${String(i).padStart(6, '0')}`,
    name: `አበበ ከበደ ${i + 1} - Ethio Telecom VIP Contact`,
    direction: (i % 3 === 0 ? 'missed' : i % 2 === 0 ? 'outgoing' : 'incoming') as
      | 'missed'
      | 'outgoing'
      | 'incoming',
    sim: (i % 2 === 0 ? 'SIM 1' : 'SIM 2') as 'SIM 1' | 'SIM 2',
    timestamp: 1_760_000_000_000 + i * 60_000,
    duration: i % 3 === 0 ? 0 : 95,
    note: 'Follow up about monthly Ethio Telecom voice package invoice and Addis Ababa office delivery schedule.',
    tag: 'Business',
  }));

  const chunked = chunkCallsForCloud(heavyCalls);
  assert.equal(chunked.totalCalls, 4_200);
  assert.ok(chunked.batches.length >= Math.ceil(4_200 / CLOUD_CALL_SYNC_BATCH_SIZE));

  // Every batch strictly respects both item count and byte budget (<45% of 1MiB Firestore doc limit)
  for (let i = 0; i < chunked.batches.length; i += 1) {
    const b = chunked.batches[i];
    assert.equal(b.batchIndex, i);
    assert.ok(b.calls.length > 0 && b.calls.length <= CLOUD_CALL_SYNC_BATCH_SIZE);
    assert.ok(b.estimatedBytes <= CLOUD_CALL_SYNC_MAX_DOC_BYTES);
  }

  // Appending 3 brand-new calls must leave ALL earlier batches' hashes 100% unchanged
  const withNewCalls = [
    ...heavyCalls,
    ...Array.from({ length: 3 }, (_, j) => ({
      id: `android_new_${j + 1}`,
      number: '+251911999999',
      name: 'New Caller',
      direction: 'outgoing' as const,
      sim: 'SIM 1' as const,
      timestamp: 1_760_000_000_000 + (4_200 + j) * 60_000,
      duration: 42,
      note: null,
      tag: null,
    })),
  ];
  const updated = chunkCallsForCloud(withNewCalls);
  assert.equal(updated.totalCalls, 4_203);
  for (let i = 0; i < chunked.batches.length - 1; i += 1) {
    assert.equal(
      updated.batches[i].hash,
      chunked.batches[i].hash,
      `Earlier batch ${i} should stay immutable when new calls are appended`,
    );
  }

  // Commit waves must bound both op count and total byte payload per Firestore commit
  const waves = partitionCommitWaves(chunked.batches);
  assert.ok(waves.length >= Math.ceil(chunked.batches.length / CLOUD_CALL_SYNC_COMMIT_MAX_OPS));
  for (const wave of waves) {
    assert.ok(wave.length >= 1 && wave.length <= CLOUD_CALL_SYNC_COMMIT_MAX_OPS);
    const waveBytes = wave.reduce((sum, item) => sum + item.estimatedBytes, 0);
    assert.ok(waveBytes <= CLOUD_CALL_SYNC_COMMIT_MAX_BYTES);
  }
});






