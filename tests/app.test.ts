import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { serviceMatches } from '../src/lib/serviceSearch';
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
import { buildCareerShareText } from '@/src/lib/careerChat';
import {
  AMHARIC_HIGGSFIELD_SCENE_LINES,
  ENGLISH_HIGGSFIELD_SCENE_LINES,
  PROMO_HIGGSFIELD_PACKS,
  PROMO_HIGGSFIELD_SCENE_CATALOG,
  buildHiggsfieldCliPack,
  getPromoHiggsfieldPackById,
  isPromoHiggsfieldSceneId,
} from '@/src/lib/promoHiggsfieldRenderer';
import { AMHARIC_SCENE_LINES, ENGLISH_SCENE_LINES } from '@/src/lib/promoAudio';
import {
  buildRecordingShotListText,
  computeClipVideoTime,
  computeSceneRecordingTargetSec,
  formatSceneTimeRange,
  isPromoOutroSceneId,
  resolveSceneScreenPlayback,
} from '@/src/lib/promoScreenClips';
import { areActiveTabPropsEqual } from '@/src/lib/tabPerformance';
import {
  INITIAL_SCROLL_DIRECTION_STATE,
  computeNextScrollHideState,
} from '@/src/lib/useScrollDirection';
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
  computeBestCallTimeInsight,
  countLinkedNumbersByName,
  findDuplicateContactCandidates,
  findSiblingContactProfiles,
  findUnsavedFrequentCallers,
  getContactKey,
  groupSavedContactsByPerson,
  parseCsvContacts,
  parseVCardContacts,
  resolveLinkedContactPhones,
  summarizeLinkedPhoneCalls,
} from '@/src/lib/contacts';
import {
  DEFAULT_SIM_CARRIERS,
  DEFAULT_SIM_SYNC_PREFS,
  DEFAULT_TARIFFS,
  DEFAULT_VOICE_BUNDLES,
  ETHIOPIAN_RIDE_SHORT_CALLS,
  VOICE_BUNDLE_PRESETS,
  applyDetectedSimsToConfig,
  computeBundleSavingsAdvice,
  computeBundleStatus,
  computePrefixCarrierSplit,
  detectCarrier,
  detectSimCarrierFromNative,
  estimateCallCostEtb,
  filterCallsByEnabledSims,
  getActiveBundleAlerts,
  normaliseEthPhone,
  resolveSimSlotCarrier,
  swapSimSlotsConfig,
  toDialableUssdHref,
  type TariffConfig,
} from '@/src/lib/ethiopia';
import {
  buildCallWrappedCaption,
  buildMonthlyCallWrapped,
  stepEthiopianMonth,
} from '@/src/lib/callWrapped';
import {
  CALLBACK_QUICK_REPLY_TEMPLATES,
  buildSmsReplyHref,
  buildTelegramReplyHref,
  buildWhatsAppReplyHref,
  getQuickReplyText,
} from '@/src/lib/quickReply';
import {
  DEFAULT_WORK_MODE_CONFIG,
  computeWorkReport,
  isWorkCall,
} from '@/src/lib/workMode';
import {
  getEthiopianMonthName,
  toEthiopianDate,
  toGregorianDate,
} from '@/src/lib/ethiopianCalendar';
import { buildVersionedBackupJson, callsToCsv } from '@/src/lib/export';
import { initials, isPhoneLikeName } from '@/src/lib/format';
import { buildHomeWidgetSnapshot } from '@/src/lib/homeWidget';
import {
  UI_STRINGS_AM,
  UI_STRINGS_EN,
  translateUi,
  uiLangToCalendarLang,
  type UiStringKey,
} from '@/src/lib/i18n';
import {
  applyDailyAppOpen,
  computeContactStatuses,
  eatDateDiffDays,
  getEffectiveStreak,
  reconcileContactMilestones,
  toEatDateString,
} from '@/src/lib/gamification';
import {
  CONTACT_BADGE_DEFINITIONS,
  CONTACT_DAY_BADGE_DEFINITIONS,
} from '@/src/lib/gamificationConstants';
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
import {
  detectSpamOrFlashCallers,
  findUnansweredOutgoingCalls,
  isSpamTag,
  quietContactsAnalysis,
  triageUnreturnedMissedCalls,
  typicalIntervalDays,
} from '@/src/lib/reminders';
import {
  buildMilestoneCardDisplayModel,
  formatAnimatedMilestoneCounter,
  parseAnimatedMilestoneLabel,
} from '@/src/lib/milestoneShare';
import {
  sanitizeAlertTypePrefs,
  sanitizeExpandedSettingsSections,
} from '@/src/store/sanitizers';
import {
  buildScheduleDeliveryKey,
  formatScheduledCountdown,
  isScheduleDelivered,
  parseDateTimeLocalValue,
  toDateTimeLocalValue,
  validateScheduledTime,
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
import {
  createTelegramLoginChallenge,
  getTelegramLoginChallengeStatus,
  resolveTelegramLoginCallback,
  resolveTelegramLoginStartCommand,
  verifyTelegramPollToken,
  verifyTelegramSessionToken,
} from '@/server/telegramBot';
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
      versionCode: 22,
      versionName: '1.0.10',
      apkUrl: 'http://example.com/app.apk',
      notes: 'insecure',
    }),
    null,
  );
  const valid = parseUpdateManifest({
    versionCode: 22,
    versionName: '1.0.10',
    apkUrl: 'https://youthful-limiter-kjk7s.web.app/downloads/call-analyzer-eth-1.0.10.apk',
    notes: 'Release 1.0.10',
    mandatory: false,
  });
  assert.ok(valid);
  assert.equal(valid.versionCode, 22);
  assert.equal(valid.versionName, '1.0.10');
  assert.equal(valid.paused, false);

  const pausedManifest = parseUpdateManifest({
    versionCode: 25,
    versionName: '1.0.11',
    apkUrl: 'https://youthful-limiter-kjk7s.web.app/downloads/call-analyzer-eth-1.0.11.apk',
    notes: 'Paused mandatory release',
    mandatory: true,
    paused: true,
  });
  assert.ok(pausedManifest);
  assert.equal(pausedManifest.mandatory, true);
  assert.equal(pausedManifest.paused, true);
});

test('Reminder timing retains morning summary hours without a diagnostic panel', () => {
  const settings = fs.readFileSync(path.join(ROOT, 'src/components/SettingsTab.tsx'), 'utf8');
  assert.match(settings, /morningSummaryHour: Number\(e.target.value\)/);
  assert.doesNotMatch(settings, /NotificationHealth|Notification health|Send test alert/i);
});

test('Call history preserves localized day labels across year boundaries and repeated days', () => {
  const times = [new Date(2023, 11, 31, 9), new Date(2024, 0, 1, 12), new Date(2024, 0, 1, 13)];
  const history = times.map((time, index) => ({ id: String(index), timestamp: time.getTime() })) as Parameters<typeof groupCalls>[0];
  const sections = groupCalls(history);
  assert.deepEqual(sections.map(s => s.data.map(c => c.id)), [['2', '1'], ['0']]);
  for (const section of sections) {
    assert.equal(section.title, new Date(section.data[0].timestamp).toLocaleDateString([], {
      weekday: 'short', month: 'short', day: 'numeric',
    }));
  }
});

test('release v1.0.13 Build 27 versions and Telegram URL stay synchronized across app, package, Android, and version.json', () => {
  assert.equal(APP_VERSION_NAME, '1.0.13');
  assert.equal(APP_VERSION_CODE, 27);
  assert.equal(APP_TELEGRAM_URL, 'https://t.me/callanalyzer_eth');

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')) as {
    version: string;
  };
  assert.equal(pkg.version, '1.0.13');

  const gradle = fs.readFileSync(path.join(ROOT, 'android/app/build.gradle'), 'utf8');
  assert.match(gradle, /\bversionCode\s+27\b/);
  assert.match(gradle, /\bversionName\s+"1\.0\.13"/);

  const versionJson = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public/version.json'), 'utf8'),
  ) as {
    versionCode: number;
    versionName: string;
    apkUrl: string;
    notes: string;
  };
  assert.equal(versionJson.versionCode, 27);
  assert.equal(versionJson.versionName, '1.0.13');
  assert.match(versionJson.apkUrl, /^https:\/\/.*1\.0\.13\.apk$/);
  assert.match(versionJson.notes, /Build 27/i);
  assert.equal(/promo/i.test(versionJson.notes), false);

  for (const note of LATEST_RELEASE_NOTES) {
    assert.equal(/promo/i.test(`${note.id} ${note.title} ${note.detail}`), false);
  }
  assert.ok(LATEST_RELEASE_NOTES.some((note) => /8294/.test(note.detail)));
  assert.ok(ADMIN_RELEASE_NOTES.some((note) => /promo/i.test(note.title)));
  assert.ok(ADMIN_RELEASE_NOTES.some((note) => /Cloud Run/i.test(note.title)));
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

test('storytelling scenarios expose 7 4-act stories with synced Amharic and English narration scripts', () => {
  assert.deepEqual(
    PROMO_STORIES.map((story) => story.id),
    ['interview', 'birthday', 'emergency', 'quietSelam', 'holiday', 'v109', 'curiosityReel'],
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
  assert.match(adminSrc, /label:\s*'Promo & Lab'/);
  assert.match(adminSrc, /Telegram Bot & Backend Hosting/);
  assert.match(adminSrc, /UI Test Versions \(Admin Only\)/);
  assert.match(adminSrc, /Notification Icon & Deep-Link Tester/);
  assert.doesNotMatch(adminSrc, /key:\s*'test'\s*as\s*AdminCategory/);
  assert.doesNotMatch(adminSrc, /key:\s*'telegram'\s*as\s*AdminCategory/);

  const catTabsSrc = fs.readFileSync(path.join(ROOT, 'src/components/CategoryTabs.tsx'), 'utf8');
  assert.match(catTabsSrc, /6:\s*'grid grid-cols-3'/);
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

test('offline-first boot pre-hydrates cached verified session, enables persistent Firestore cache, and handles lie-fi', () => {
  const firebaseSrc = fs.readFileSync(path.join(ROOT, 'src/lib/firebase.ts'), 'utf8');
  assert.match(firebaseSrc, /persistentLocalCache/);
  assert.match(firebaseSrc, /persistentMultipleTabManager/);

  const ctxSrc = fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8');
  assert.match(ctxSrc, /readCachedSessionMeta/);
  assert.match(ctxSrc, /preHydratedRef\.current/);
  assert.match(ctxSrc, /offlineFastUnblockTimer[\s\S]*450/);
  assert.match(ctxSrc, /FIRESTORE_GETDOC_TIMEOUT/);
  assert.match(ctxSrc, /isNavigatorOffline\(\)/);
  assert.match(ctxSrc, /skipOfflineBootWait/);

  const offlineSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/OfflineIndicator.tsx'),
    'utf8',
  );
  assert.match(offlineSrc, /isOfflineOverride/);

  const appSrc = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf8');
  assert.match(appSrc, /cachedSession\?\.emailVerified/);
  assert.match(appSrc, /isOfflineOverride=\{syncStatus === 'offline'\}/);
  assert.match(appSrc, /Open offline/);
});

test('Phase 1 smarter missed-call triage groups repeat attempts, prioritizes urgent/VIP callers, and computes pattern hints', () => {
  const now = Date.UTC(2026, 3, 10, 12, 0, 0);
  const hour = 60 * 60 * 1000;

  const calls: CallRecord[] = [
    // Regular caller with 3 repeat unreturned missed calls + past long talks
    makeCall({
      id: 'hist-talk-1',
      number: '+251911000111',
      name: 'Dawit',
      direction: 'incoming',
      duration: 240,
      timestamp: now - 48 * hour,
    }),
    makeCall({
      id: 'hist-talk-2',
      number: '0911000111',
      name: 'Dawit',
      direction: 'outgoing',
      duration: 300,
      timestamp: now - 24 * hour,
    }),
    makeCall({
      id: 'miss-dawit-1',
      number: '+251911000111',
      name: 'Dawit',
      direction: 'missed',
      duration: 0,
      timestamp: now - 3 * hour,
    }),
    makeCall({
      id: 'miss-dawit-2',
      number: '0911000111',
      name: 'Dawit',
      direction: 'missed',
      duration: 0,
      timestamp: now - 2 * hour,
    }),
    makeCall({
      id: 'miss-dawit-3',
      number: '+251911000111',
      name: 'Dawit',
      direction: 'missed',
      duration: 0,
      timestamp: now - 1 * hour,
    }),
    // VIP caller with 1 missed call and short past calls (flash pattern)
    makeCall({
      id: 'vip-flash-1',
      number: '+251922000222',
      name: 'Selam',
      direction: 'incoming',
      duration: 8,
      timestamp: now - 30 * hour,
    }),
    makeCall({
      id: 'vip-flash-2',
      number: '+251922000222',
      name: 'Selam',
      direction: 'outgoing',
      duration: 12,
      timestamp: now - 10 * hour,
    }),
    makeCall({
      id: 'miss-vip-1',
      number: '+251922000222',
      name: 'Selam',
      direction: 'missed',
      duration: 0,
      timestamp: now - 30 * 60 * 1000,
    }),
    // Brand-new first-time caller with 1 missed call
    makeCall({
      id: 'miss-new-1',
      number: '+251711000333',
      name: '',
      direction: 'missed',
      duration: 0,
      timestamp: now - 10 * 60 * 1000,
    }),
    // Returned missed call (answered afterward) — should NOT appear
    makeCall({
      id: 'miss-returned',
      number: '+251933000444',
      name: 'Miki',
      direction: 'missed',
      duration: 0,
      timestamp: now - 5 * hour,
    }),
    makeCall({
      id: 'ans-returned',
      number: '+251933000444',
      name: 'Miki',
      direction: 'outgoing',
      duration: 95,
      timestamp: now - 4 * hour,
    }),
  ];

  const favorites = new Set([getContactKey('+251922000222')]);
  const triaged = triageUnreturnedMissedCalls(calls, new Set(), favorites, new Date(now));

  assert.equal(triaged.length, 3);
  assert.equal(triaged[0].latest.id, 'miss-dawit-3');
  assert.equal(triaged[0].attemptCount, 3);
  assert.equal(triaged[0].urgent, true);
  assert.deepEqual(triaged[0].attemptIds, ['miss-dawit-3', 'miss-dawit-2', 'miss-dawit-1']);
  assert.equal(triaged[0].patternHint, 'urgent-repeat');
  assert.match(triaged[0].patternLabel, /Usually talks/);

  assert.equal(triaged[1].latest.id, 'miss-vip-1');
  assert.equal(triaged[1].isVip, true);
  assert.equal(triaged[1].urgent, true);
  assert.equal(triaged[1].patternHint, 'short-flash');
  assert.match(triaged[1].patternLabel, /likely flash/);

  assert.equal(triaged[2].latest.id, 'miss-new-1');
  assert.equal(triaged[2].patternHint, 'new-number');
  assert.equal(triaged[2].patternLabel, 'First-time caller');

  // Dismissing all attemptIds of Dawit removes Dawit completely (no resurfacing of earlier attempts)
  const afterDismiss = triageUnreturnedMissedCalls(
    calls,
    new Set(triaged[0].attemptIds),
    favorites,
    new Date(now),
  );
  assert.equal(afterDismiss.length, 2);
  assert.equal(afterDismiss[0].latest.id, 'miss-vip-1');
});

test('Phase 1 findUnsavedFrequentCallers surfaces 3+ call unnamed numbers and excludes saved & named callers', () => {
  const savedContacts: Record<string, ContactProfile> = {
    [getContactKey('+251911111111')]: {
      key: getContactKey('+251911111111'),
      number: '+251911111111',
      name: 'Saved Friend',
      tag: 'Friends',
      birthday: null,
      events: [],
      notes: '',
      updatedAt: 1_000,
    },
  };

  const calls: CallRecord[] = [
    ...Array.from({ length: 4 }, (_, i) =>
      makeCall({
        id: `saved-${i}`,
        number: i % 2 === 0 ? '+251911111111' : '0911111111',
        name: 'Saved Friend',
        timestamp: 10_000 + i * 1_000,
      }),
    ),
    ...Array.from({ length: 4 }, (_, i) =>
      makeCall({
        id: `named-phonebook-${i}`,
        number: '+251911998877',
        name: i === 1 ? 'Temu' : '',
        direction: 'incoming',
        duration: 45,
        timestamp: 15_000 + i * 1_000,
      }),
    ),
    ...Array.from({ length: 5 }, (_, i) =>
      makeCall({
        id: `unsaved-a-${i}`,
        number: '+251711222333',
        name: i === 2 ? 'Unknown' : '',
        direction: i === 4 ? 'missed' : 'incoming',
        duration: i === 4 ? 0 : 45,
        timestamp: 20_000 + i * 1_000,
      }),
    ),
    ...Array.from({ length: 3 }, (_, i) =>
      makeCall({
        id: `unsaved-b-${i}`,
        number: '0922333444',
        name: '0922333444',
        direction: 'outgoing',
        duration: 60,
        timestamp: 30_000 + i * 1_000,
      }),
    ),
    makeCall({ id: 'low-1', number: '0944555666', name: '', timestamp: 40_000 }),
    makeCall({ id: 'low-2', number: '0944555666', name: '', timestamp: 41_000 }),
    ...Array.from({ length: 4 }, (_, i) =>
      makeCall({ id: `priv-${i}`, number: 'Private Number', name: '', timestamp: 50_000 + i }),
    ),
  ];

  const unsaved = findUnsavedFrequentCallers(calls, savedContacts, { minCalls: 3 });
  assert.equal(unsaved.length, 2);
  assert.equal(unsaved[0].key, getContactKey('+251711222333'));
  assert.equal(unsaved[0].totalCalls, 5);
  assert.equal(unsaved[0].missed, 1);
  assert.equal(unsaved[0].carrier, 'SFC');
  assert.equal(unsaved[0].callerNameHint, '');

  assert.equal(unsaved[1].key, getContactKey('0922333444'));
  assert.equal(unsaved[1].totalCalls, 3);
  assert.equal(unsaved[1].carrier, 'ETC');
  assert.equal(unsaved[1].callerNameHint, '');

  const savedContactsUi = fs.readFileSync(
    path.join(ROOT, 'src/components/SavedContactsSection.tsx'),
    'utf8',
  );
  assert.doesNotMatch(savedContactsUi, /Pick one contact/);
});

test('ROADMAP.md preserves all 4 phases and vite.config.ts trims unused Flaticon assets', () => {
  const roadmap = fs.readFileSync(path.join(ROOT, 'ROADMAP.md'), 'utf8');
  assert.match(roadmap, /Phase 1/);
  assert.match(roadmap, /Phase 2/);
  assert.match(roadmap, /Phase 3/);
  assert.match(roadmap, /Phase 4/);
  assert.match(roadmap, /Smarter Missed-Call Triage/);
  assert.match(roadmap, /Unsaved Frequent Callers/);

  const viteCfg = fs.readFileSync(path.join(ROOT, 'vite.config.ts'), 'utf8');
  assert.match(viteCfg, /trimFlaticonUicons/);
  assert.match(viteCfg, /vendor-react/);
});

test('Phase 2 Monthly Call Wrapped computes Ethiopian month stats safely without exposing phone numbers', () => {
  const now = new Date(Date.UTC(2026, 2, 20, 10, 0, 0)); // Megabit 2018 EC
  const ec = toEthiopianDate(now);

  const contacts: Record<string, ContactProfile> = {
    [getContactKey('+251911223344')]: {
      key: getContactKey('+251911223344'),
      number: '+251911223344',
      name: 'Hanna Tesfaye',
      tag: 'Family',
      birthday: null,
      events: [],
      notes: '',
      updatedAt: now.getTime(),
    },
  };

  const calls: CallRecord[] = [
    makeCall({
      id: 'w1',
      number: '+251911223344',
      name: 'Hanna Tesfaye',
      direction: 'incoming',
      duration: 600,
      timestamp: now.getTime() - 2 * 86_400_000,
    }),
    makeCall({
      id: 'w2',
      number: '+251711889900',
      name: '+251711889900',
      direction: 'missed',
      duration: 0,
      timestamp: now.getTime() - 86_400_000,
    }),
    makeCall({
      id: 'w3',
      number: '+251711889900',
      name: '+251711889900',
      direction: 'outgoing',
      duration: 180,
      timestamp: now.getTime() - 80_000_000,
    }),
  ];

  const streak: StreakRecord = {
    currentStreak: 4,
    longestStreak: 12,
    lastActiveDate: '2026-03-20',
  };

  const masked = buildMonthlyCallWrapped(calls, contacts, streak, {
    ethYear: ec.year,
    ethMonth: ec.month,
    maskTopCaller: true,
    now,
  });
  assert.equal(masked.totalCalls, 3);
  assert.equal(masked.totalTalkSeconds, 780);
  assert.equal(masked.callbackRatePercent, 100);
  assert.equal(masked.longestStreakDays, 12);
  assert.equal(masked.topCallerSafeLabelEn, 'Family Circle');
  assert.equal(masked.topCallerSafeLabelEn.includes('251'), false);

  const unmasked = buildMonthlyCallWrapped(calls, contacts, streak, {
    ethYear: ec.year,
    ethMonth: ec.month,
    maskTopCaller: false,
    now,
  });
  assert.equal(unmasked.topCallerSafeLabelEn, 'Hanna Tesfaye');

  const captionEn = buildCallWrappedCaption(masked, 'en');
  const captionAm = buildCallWrappedCaption(masked, 'am');
  assert.match(captionEn, /Call Wrapped/);
  assert.match(captionAm, /የጥሪ ማጠቃለያ/);
  assert.equal(captionEn.includes('911223344'), false);

  // Ethiopian 13-month rollover check
  assert.deepEqual(stepEthiopianMonth(2018, 1, -1), { ethYear: 2017, ethMonth: 13 });
  assert.deepEqual(stepEthiopianMonth(2018, 13, 1), { ethYear: 2019, ethMonth: 1 });
});

test('Phase 2 bilingual Callback Quick-Reply templates and SMS/WhatsApp/Telegram deep links format cleanly', () => {
  assert.ok(CALLBACK_QUICK_REPLY_TEMPLATES.length >= 4);
  const tpl = CALLBACK_QUICK_REPLY_TEMPLATES[0];
  const en = getQuickReplyText(tpl, 'en');
  const am = getQuickReplyText(tpl, 'am');
  assert.match(en, /10 minutes/);
  assert.match(am, /10 ደቂቃ/);

  const sms = buildSmsReplyHref('+251 911-22-33-44', en);
  assert.ok(sms.startsWith('sms:+251911223344?body='));

  const wa = buildWhatsAppReplyHref('0911223344', am);
  assert.ok(wa.startsWith('https://wa.me/251911223344?text='));

  const tgByPhone = buildTelegramReplyHref('0711223344', en);
  assert.ok(tgByPhone.startsWith('https://t.me/+251711223344?text='));

  const tgByUser = buildTelegramReplyHref('0711223344', en, '@abebe_eth');
  assert.ok(tgByUser.startsWith('https://t.me/abebe_eth?text='));
});

test('Phase 3 smart ETC/SFC bundle alerts, night/daily presets, and 09x/07x prefix split compute accurately', () => {
  assert.ok(VOICE_BUNDLE_PRESETS.some((p) => p.carrier === 'ETC' && p.period === 'night'));
  assert.ok(VOICE_BUNDLE_PRESETS.some((p) => p.carrier === 'SFC' && p.period === 'daily'));
  assert.ok(VOICE_BUNDLE_PRESETS.some((p) => p.carrier === 'SFC' && p.period === 'night'));

  const now = Date.UTC(2026, 3, 15, 12, 0, 0);
  const tariffs: TariffConfig = {
    sim1RatePerMin: 0.5,
    sim2RatePerMin: 0.55,
    billingMode: 'per-second',
    monthlyBudgetEtb: 500,
  };
  const calls: CallRecord[] = [
    // 90 minutes outgoing on SIM 1 (09x ETC) -> leaves 10% of 100-min bundle (<15% low alert)
    makeCall({
      id: 'b1',
      number: '0911111111',
      direction: 'outgoing',
      sim: 'SIM 1',
      duration: 5400,
      timestamp: now - 2 * 3_600_000,
    }),
    // 10 minutes outgoing on SIM 2 (07x SFC)
    makeCall({
      id: 'b2',
      number: '+251711222222',
      direction: 'outgoing',
      sim: 'SIM 2',
      duration: 600,
      timestamp: now - 3_600_000,
    }),
  ];

  const bundles = {
    sim1: {
      enabled: true,
      name: 'ETC Weekly 100 Min',
      totalMinutes: 100,
      priceEtb: 45,
      startedAt: now - 2 * 86_400_000,
      expiresAt: now + 5 * 86_400_000,
    },
    sim2: {
      enabled: true,
      name: 'SFC Daily 20 Min',
      totalMinutes: 20,
      priceEtb: 12,
      startedAt: now - 18 * 3_600_000,
      expiresAt: now + 6 * 3_600_000, // 6h left -> expiring soon (<=24h)
    },
  };

  const s1 = computeBundleStatus('SIM 1', bundles.sim1, calls, 'per-second', now);
  assert.equal(s1.isLowMinutes, true);
  assert.equal(s1.isExpiringSoon, false);

  const s2 = computeBundleStatus('SIM 2', bundles.sim2, calls, 'per-second', now);
  assert.equal(s2.isLowMinutes, false);
  assert.equal(s2.isExpiringSoon, true);
  assert.equal(s2.hoursLeft, 6);

  const alerts = getActiveBundleAlerts(
    bundles,
    calls,
    tariffs,
    { sim1Label: 'ETC', sim2Label: 'SFC' },
    now,
  );
  assert.equal(alerts.length, 2);
  assert.equal(alerts[0].severity, 'low');
  assert.equal(alerts[1].severity, 'expiring');

  const split = computePrefixCarrierSplit(calls, tariffs);
  const etc = split.find((s) => s.carrier === 'ETC');
  const sfc = split.find((s) => s.carrier === 'SFC');
  assert.ok(etc && sfc);
  assert.equal(etc.outgoingMinutes, 90);
  assert.equal(sfc.outgoingMinutes, 10);
  assert.equal(etc.sharePercent, 90);
  assert.equal(sfc.sharePercent, 10);
});

test('Phase 3 Work vs Personal SIM Mode separates work spend, business-hours answer rate, and missed work leads', () => {
  const baseDay = new Date(2026, 3, 15, 10, 0, 0); // 10:00 AM local (inside 8:00-18:00)
  const afterHours = new Date(2026, 3, 15, 21, 0, 0); // 9:00 PM local (after hours)
  const now = new Date(2026, 3, 15, 22, 0, 0);

  const tariffs: TariffConfig = {
    sim1RatePerMin: 0.5,
    sim2RatePerMin: 0.6,
    billingMode: 'per-second',
    monthlyBudgetEtb: 0,
  };

  const contacts: Record<string, ContactProfile> = {
    [getContactKey('0911555666')]: {
      key: getContactKey('0911555666'),
      number: '0911555666',
      name: 'Client Kebede',
      tag: 'Client',
      birthday: null,
      events: [],
      notes: '',
      updatedAt: baseDay.getTime(),
    },
  };

  const calls: CallRecord[] = [
    // Work SIM 2 answered during business hours
    makeCall({
      id: 'wk-1',
      number: '0711999888',
      name: 'Supplier',
      direction: 'incoming',
      sim: 'SIM 2',
      duration: 180,
      timestamp: baseDay.getTime(),
    }),
    // Work SIM 2 missed during business hours (unreturned lead)
    makeCall({
      id: 'wk-2',
      number: '0711777666',
      name: 'New Lead',
      direction: 'missed',
      sim: 'SIM 2',
      duration: 0,
      timestamp: baseDay.getTime() + 60_000,
    }),
    // Personal SIM 1 call to a Client-tagged contact after hours -> classified as Work!
    makeCall({
      id: 'wk-3',
      number: '0911555666',
      name: 'Client Kebede',
      direction: 'outgoing',
      sim: 'SIM 1',
      duration: 120,
      timestamp: afterHours.getTime(),
    }),
    // Personal SIM 1 family call
    makeCall({
      id: 'pers-1',
      number: '0922444555',
      name: 'Mom',
      direction: 'outgoing',
      sim: 'SIM 1',
      duration: 240,
      timestamp: baseDay.getTime() + 120_000,
    }),
  ];

  assert.equal(isWorkCall(calls[0], contacts, DEFAULT_WORK_MODE_CONFIG), true);
  assert.equal(isWorkCall(calls[2], contacts, DEFAULT_WORK_MODE_CONFIG), true);
  assert.equal(isWorkCall(calls[3], contacts, DEFAULT_WORK_MODE_CONFIG), false);

  const report = computeWorkReport(
    calls,
    calls,
    contacts,
    tariffs,
    DEFAULT_WORK_MODE_CONFIG,
    new Set(),
    new Set(),
    now,
  );
  assert.equal(report.totalWorkCalls, 3);
  assert.equal(report.personalCalls.length, 1);
  assert.equal(report.businessHoursIncoming, 2);
  assert.equal(report.businessHoursAnswered, 1);
  assert.equal(report.businessHoursAnswerRate, 50);
  assert.equal(report.afterHoursWorkCalls, 1);
  assert.equal(report.workSpendEtb, 1);
  assert.equal(report.personalSpendEtb, 2);
  assert.equal(report.missedWorkLeads.length, 1);
  assert.equal(report.missedWorkLeads[0].latest.id, 'wk-2');
});

test('Firebase startup testConnection distinguishes real config errors from transient offline/lie-fi delays', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'firebase-applet-config.json'), 'utf8'));
  assert.equal(cfg.projectId, 'call-analyzer---eth');
  assert.ok(cfg.apiKey && cfg.apiKey.length > 10);
  assert.ok(
    typeof cfg.firestoreDatabaseId === 'string' && cfg.firestoreDatabaseId.trim().length > 0,
  );

  const firebaseSrc = fs.readFileSync(path.join(ROOT, 'src/lib/firebase.ts'), 'utf8');
  assert.match(firebaseSrc, /hasValidFirebaseConfig/);
  assert.match(firebaseSrc, /isFirestoreDatabaseMisconfigured/);
  assert.match(firebaseSrc, /getDocFromServer\(doc\(db, 'test', 'connection'\)\)/);
  assert.match(firebaseSrc, /res\.status === 400 \|\| res\.status === 404/);
});

test('Phase 4 EN/Amharic UI i18n dictionary maintains 100% key and placeholder parity', () => {
  const enKeys = Object.keys(UI_STRINGS_EN).sort() as UiStringKey[];
  const amKeys = Object.keys(UI_STRINGS_AM).sort() as UiStringKey[];
  assert.deepEqual(amKeys, enKeys);
  assert.ok(enKeys.length >= 60);

  const placeholderRegex = /\{[a-zA-Z0-9_]+\}/g;
  for (const key of enKeys) {
    const enVal = UI_STRINGS_EN[key];
    const amVal = UI_STRINGS_AM[key];
    assert.ok(enVal.trim().length > 0, `Empty EN string for ${key}`);
    assert.ok(amVal.trim().length > 0, `Empty AM string for ${key}`);
    const enVars = (enVal.match(placeholderRegex) ?? []).sort();
    const amVars = (amVal.match(placeholderRegex) ?? []).sort();
    assert.deepEqual(amVars, enVars, `Placeholder mismatch for ${key}`);
  }

  assert.equal(translateUi('en', 'nav.calls'), 'Calls');
  assert.equal(translateUi('am', 'nav.calls'), 'ጥሪዎች');
  assert.equal(translateUi('en', 'widget.minLeft', { min: 42 }), '42m left');
  assert.equal(translateUi('am', 'widget.minLeft', { min: 42 }), '42 ደቂቃ ቀሪ');
  assert.equal(uiLangToCalendarLang('en'), 'english');
  assert.equal(uiLangToCalendarLang('am'), 'amharic');
});

test('Phase 4 buildHomeWidgetSnapshot computes EC date, unreturned missed count, and bundle status with zero PII', () => {
  const now = new Date(2026, 3, 15, 14, 0, 0);
  const secretPhone = '0911987654';
  const secretName = 'Abebe Secret Client';

  const calls: CallRecord[] = [
    makeCall({
      id: 'w-missed-1',
      number: secretPhone,
      name: secretName,
      direction: 'missed',
      sim: 'SIM 1',
      duration: 0,
      timestamp: now.getTime() - 30 * 60_000,
    }),
    makeCall({
      id: 'w-missed-dismissed',
      number: '0922111222',
      name: 'Dismissed Caller',
      direction: 'missed',
      sim: 'SIM 1',
      duration: 0,
      timestamp: now.getTime() - 45 * 60_000,
    }),
    makeCall({
      id: 'w-out-1',
      number: '0933444555',
      name: 'Friend',
      direction: 'outgoing',
      sim: 'SIM 1',
      duration: 90 * 60, // 90m used of 100m -> 10m left (<15% => low)
      timestamp: now.getTime() - 2 * 3_600_000,
    }),
  ];

  const bundles = {
    sim1: {
      enabled: true,
      name: 'ETC Weekly 100 Min',
      totalMinutes: 100,
      priceEtb: 45,
      startedAt: now.getTime() - 2 * 86_400_000,
      expiresAt: now.getTime() + 5 * 86_400_000,
    },
    sim2: {
      enabled: false,
      name: 'SFC Weekly 120 Min',
      totalMinutes: 120,
      priceEtb: 50,
      startedAt: 0,
      expiresAt: 0,
    },
  };

  const snapEn = buildHomeWidgetSnapshot({
    calls,
    dismissedMissedIds: new Set(['w-missed-dismissed']),
    favorites: new Set(),
    voiceBundles: bundles,
    billingMode: 'per-second',
    uiLang: 'en',
    isDark: true,
    now,
  });

  assert.equal(snapEn.ecDateLabel.endsWith(' EC'), true);
  assert.equal(snapEn.unreturnedMissedCount, 1);
  assert.equal(snapEn.missedValueLabel, '1');
  assert.equal(snapEn.bundleStatusLevel, 'low');
  assert.equal(snapEn.bundleRemainingLabel, '10m left');
  assert.equal(snapEn.isDark, true);

  // Privacy check: zero phone numbers or caller names anywhere in snapshot JSON
  const serialized = JSON.stringify(snapEn);
  assert.equal(serialized.includes(secretPhone), false);
  assert.equal(serialized.includes(secretName), false);
  assert.equal(serialized.includes('0922111222'), false);

  const snapAm = buildHomeWidgetSnapshot({
    calls: [],
    dismissedMissedIds: new Set(),
    voiceBundles: {
      sim1: { ...bundles.sim1, enabled: false },
      sim2: { ...bundles.sim2, enabled: false },
    },
    uiLang: 'am',
    isDark: false,
    now,
  });
  assert.equal(snapAm.ecDateLabel.endsWith(' ዓ.ም'), true);
  assert.equal(snapAm.unreturnedMissedCount, 0);
  assert.equal(snapAm.missedValueLabel, 'ሁሉም ተመልሷል');
  assert.equal(snapAm.bundleStatusLevel, 'none');
  assert.equal(snapAm.bundleRemainingLabel, 'ጥቅል የለም');
});

test('Phase 4 native Android home-screen widget files and manifest registration are intact', () => {
  const providerPath = path.join(
    ROOT,
    'android/app/src/main/java/com/callanalyzer/eth/widget/CallSummaryWidgetProvider.kt',
  );
  const bridgePath = path.join(
    ROOT,
    'android/app/src/main/java/com/callanalyzer/eth/widget/HomeWidgetBridgePlugin.kt',
  );
  const layoutPath = path.join(ROOT, 'android/app/src/main/res/layout/widget_call_summary.xml');
  const infoPath = path.join(ROOT, 'android/app/src/main/res/xml/call_summary_widget_info.xml');
  const manifestPath = path.join(ROOT, 'android/app/src/main/AndroidManifest.xml');
  const mainActivityPath = path.join(
    ROOT,
    'android/app/src/main/java/com/callanalyzer/eth/MainActivity.kt',
  );

  assert.equal(fs.existsSync(providerPath), true);
  assert.equal(fs.existsSync(bridgePath), true);
  assert.equal(fs.existsSync(layoutPath), true);
  assert.equal(fs.existsSync(infoPath), true);

  const manifest = fs.readFileSync(manifestPath, 'utf8');
  assert.match(manifest, /android:name="\.widget\.CallSummaryWidgetProvider"/);
  assert.match(manifest, /android\.appwidget\.action\.APPWIDGET_UPDATE/);
  assert.match(manifest, /@xml\/call_summary_widget_info/);

  const mainActivity = fs.readFileSync(mainActivityPath, 'utf8');
  assert.match(mainActivity, /HomeWidgetBridgePlugin::class\.java/);
});

test('Android native dual-SIM detection supports OEM column probing, live PhoneState capture, and active SIM discovery', () => {
  const readerPath = path.join(
    ROOT,
    'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogReader.kt',
  );
  const receiverPath = path.join(
    ROOT,
    'android/app/src/main/java/com/callanalyzer/eth/calllog/PhoneStateReceiver.kt',
  );
  const storePath = path.join(
    ROOT,
    'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogSyncStore.kt',
  );
  const pluginPath = path.join(
    ROOT,
    'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogSyncPlugin.kt',
  );
  const capPath = path.join(ROOT, 'src/lib/capacitor.ts');
  const ctxPath = path.join(ROOT, 'src/store/CallsContext.tsx');

  const reader = fs.readFileSync(readerPath, 'utf8');
  assert.match(reader, /fun getActiveSims\(/);
  assert.match(reader, /getAvailableOemSimColumns/);
  assert.match(reader, /resolveSimFromIntentExtras/);
  assert.match(reader, /resolveSimSlotForRow/);

  const receiver = fs.readFileSync(receiverPath, 'utf8');
  assert.match(receiver, /resolveSimFromIntentExtras/);
  assert.match(receiver, /recordRecentCallSim/);

  const store = fs.readFileSync(storePath, 'utf8');
  assert.match(store, /fun recordRecentCallSim\(/);
  assert.match(store, /fun findRecentCallSim\(/);

  const plugin = fs.readFileSync(pluginPath, 'utf8');
  assert.match(plugin, /fun getActiveSims\(/);

  const cap = fs.readFileSync(capPath, 'utf8');
  assert.match(cap, /export async function getNativeActiveSims/);

  const ctx = fs.readFileSync(ctxPath, 'utf8');
  assert.match(ctx, /getNativeActiveSims/);
});

test('ContactDetailModal omits SIM indicator and renders modern 2-number switcher & SavedContactsSection direct dial', () => {
  const modalPath = path.join(ROOT, 'src/components/ContactDetailModal.tsx');
  const savedPath = path.join(ROOT, 'src/components/SavedContactsSection.tsx');
  const usagePath = path.join(ROOT, 'src/components/UsageTab.tsx');

  const modal = fs.readFileSync(modalPath, 'utf8');
  assert.equal(modal.includes('formatSimDisplay'), false);
  assert.equal(modal.includes('stats.sims'), false);
  assert.match(modal, /role="tablist"/);
  assert.match(modal, /Phone Numbers/);
  assert.match(modal, /statusTier/);

  const saved = fs.readFileSync(savedPath, 'utf8');
  assert.match(saved, /handleDirectDial/);
  assert.match(saved, /statusSummary/);

  const usage = fs.readFileSync(usagePath, 'utf8');
  assert.match(usage, /perNumberBreakdown/);
});

test('Contacts support explicit Primary/Secondary phone ordering and add/edit/delete management', () => {
  const etcKey = getContactKey('+251911223344');
  const sfcKey = getContactKey('+251711223344');
  const etcProfile = {
    key: etcKey,
    number: '+251911223344',
    name: 'Selam Bekele',
    tag: 'Family' as const,
    birthday: { calendar: 'gregorian' as const, month: 5, day: 12 },
    events: [],
    notes: '',
    updatedAt: 1_700_000_000_000,
  };
  const sfcPrimaryProfile = {
    key: sfcKey,
    number: '+251711223344',
    name: 'Selam Bekele',
    tag: 'Family' as const,
    birthday: null,
    events: [],
    notes: '',
    isPrimary: true,
    updatedAt: 1_700_000_100_000,
  };

  const contactsMap = {
    [etcKey]: etcProfile,
    [sfcKey]: sfcPrimaryProfile,
  };

  // Even though etcProfile has a birthday and appears first, sfcPrimaryProfile is explicitly Primary
  const linked = resolveLinkedContactPhones(etcProfile.number, contactsMap, []);
  assert.equal(linked.length, 2);
  assert.equal(linked[0].number, '+251711223344');
  assert.equal(linked[0].profile?.isPrimary, true);
  assert.equal(linked[1].number, '+251911223344');

  const grouped = groupSavedContactsByPerson([etcProfile, sfcPrimaryProfile], []);
  assert.equal(grouped.length, 1);
  assert.equal(grouped[0].primary.number, '+251711223344');
  assert.equal(grouped[0].profiles[0].number, '+251711223344');
  assert.equal(grouped[0].profiles[1].number, '+251911223344');

  // Verify store actions and UI controls for add/edit/delete and Primary/Secondary switching
  const ctx = fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8');
  assert.match(ctx, /addContactPhoneNumber/);
  assert.match(ctx, /updateContactPhoneNumber/);
  assert.match(ctx, /setPrimaryContactPhone/);

  const modal = fs.readFileSync(path.join(ROOT, 'src/components/ContactDetailModal.tsx'), 'utf8');
  assert.match(modal, /Make Primary/);
  assert.match(modal, /Make Secondary/);
  assert.match(modal, /Confirm delete/);
  assert.match(modal, /Add number/);

  const overviewStart = modal.indexOf("activeCategory === 'overview'");
  const profileStart = modal.indexOf("activeCategory === 'profile'");
  assert.ok(overviewStart > 0 && profileStart > overviewStart);
  const overviewSlice = modal.slice(overviewStart, profileStart);
  assert.equal(overviewSlice.includes('Phone Numbers Manager'), false);
  assert.equal(overviewSlice.includes('handleSaveEditedPhone'), false);
  assert.equal(overviewSlice.includes('handleAddPhoneSubmit'), false);
  assert.equal(overviewSlice.includes('Make Primary'), false);

  const profileSlice = modal.slice(profileStart);
  assert.match(profileSlice, /Phone Numbers/);
  assert.match(profileSlice, /Make Primary/);
  assert.match(profileSlice, /Make Secondary/);
  assert.match(profileSlice, /Confirm delete/);
  assert.match(profileSlice, /Add number/);

  const formModal = fs.readFileSync(path.join(ROOT, 'src/components/SavedContactFormModal.tsx'), 'utf8');
  assert.match(formModal, /Add secondary phone number/);
  assert.match(formModal, /Swap primary/);
});

test('Smart Duplicate Contact Detector merges carrier/slot suffix variants without touching distinct contacts', () => {
  const profiles: ContactProfile[] = [
    {
      key: getContactKey('+251911223344'),
      number: '+251911223344',
      name: 'Abebe Kebede',
      tag: 'Work',
      birthday: null,
      events: [],
      notes: '',
      updatedAt: 1_700_000_000_000,
    },
    {
      key: getContactKey('+251711223344'),
      number: '+251711223344',
      name: 'Abebe Kebede SFC',
      tag: '',
      birthday: null,
      events: [],
      notes: '',
      updatedAt: 1_700_000_050_000,
    },
    {
      key: getContactKey('+251922556677'),
      number: '+251922556677',
      name: 'Hanna Girma',
      tag: 'Family',
      birthday: null,
      events: [],
      notes: '',
      updatedAt: 1_700_000_060_000,
    },
  ];

  const dupes = findDuplicateContactCandidates(profiles);
  assert.equal(dupes.length, 1);
  assert.equal(dupes[0].suggestedName, 'Abebe Kebede');
  assert.equal(dupes[0].profiles.length, 2);

  const savedSec = fs.readFileSync(path.join(ROOT, 'src/components/SavedContactsSection.tsx'), 'utf8');
  assert.match(savedSec, /Possible duplicate contacts/);
  assert.match(savedSec, /handleMergeDuplicateCandidate/);
});

test('Best Time to Call insight identifies peak answered window and preferred carrier line', () => {
  const makeLocalTs = (dayOffset: number, hour: number) => {
    const d = new Date(2026, 4, 10 + dayOffset, hour, 15, 0, 0);
    return d.getTime();
  };

  const contactCalls: CallRecord[] = [
    makeCall({ id: 'a1', number: '+251911223344', direction: 'outgoing', duration: 180, timestamp: makeLocalTs(0, 14) }),
    makeCall({ id: 'a2', number: '+251911223344', direction: 'incoming', duration: 240, timestamp: makeLocalTs(1, 15) }),
    makeCall({ id: 'a3', number: '+251911223344', direction: 'outgoing', duration: 120, timestamp: makeLocalTs(2, 13) }),
    makeCall({ id: 'm1', number: '+251711223344', direction: 'missed', duration: 0, timestamp: makeLocalTs(3, 8) }),
    makeCall({ id: 'm2', number: '+251711223344', direction: 'missed', duration: 0, timestamp: makeLocalTs(4, 9) }),
  ];

  const linked = [
    { key: getContactKey('+251911223344'), number: '+251911223344', carrier: 'ETC' as const },
    { key: getContactKey('+251711223344'), number: '+251711223344', carrier: 'SFC' as const },
  ];

  const insight = computeBestCallTimeInsight(contactCalls, linked);
  assert.ok(insight);
  assert.equal(insight.bestWindow, 'afternoon');
  assert.equal(insight.windowAnswerRate, 100);
  assert.equal(insight.bestCarrierHint, 'Best on ETC');
  assert.match(insight.summaryText, /Afternoon/);

  const modalSrc = fs.readFileSync(path.join(ROOT, 'src/components/ContactDetailModal.tsx'), 'utf8');
  assert.match(modalSrc, /Best time to reach/);
});

test('Airtime Savings Advisor recommends cheaper Ethiopian voice bundle based on 30-day outgoing minutes', () => {
  const tariffs: TariffConfig = {
    sim1RatePerMin: 0.5,
    sim2RatePerMin: 0.55,
    billingMode: 'per-second',
    monthlyBudgetEtb: 500,
  };
  const now = Date.now();
  // 450 outgoing minutes on ETC (09x) at 0.50 ETB/min = 225 ETB pay-as-you-go vs 180 ETB monthly bundle -> saves ~45 ETB
  const heavyEtcCalls: CallRecord[] = Array.from({ length: 15 }, (_, idx) =>
    makeCall({
      id: `etc-${idx}`,
      number: '+251911223344',
      direction: 'outgoing',
      sim: 'SIM 1',
      duration: 30 * 60, // 30 min each -> 450 min total
      timestamp: now - (idx + 1) * 86_400_000,
    }),
  );

  const advice = computeBundleSavingsAdvice(
    heavyEtcCalls,
    tariffs,
    DEFAULT_VOICE_BUNDLES,
    { sim1Label: 'ETC', sim2Label: 'SFC' },
  );
  assert.equal(advice.length, 1);
  assert.equal(advice[0].carrier, 'ETC');
  assert.equal(advice[0].preset.id, 'ethio-monthly-500');
  assert.ok(advice[0].estimatedSavingsEtb >= 40);

  const usageSrc = fs.readFileSync(path.join(ROOT, 'src/components/UsageTab.tsx'), 'utf8');
  assert.match(usageSrc, /Airtime Savings Advisor/);
  assert.match(usageSrc, /computeBundleSavingsAdvice/);
});

test('Spam & Flash-Ring Guard detects spam/flash callers and excludes spam from unreturned missed triage', () => {
  const now = new Date();
  const nowMs = now.getTime();
  const spamKey = getContactKey('+251944000111');
  const flashKey = getContactKey('+251944000222');

  const contacts: Record<string, ContactProfile> = {
    [spamKey]: {
      key: spamKey,
      number: '+251944000111',
      name: 'Promo Bot',
      tag: 'Spam',
      birthday: null,
      events: [],
      notes: '',
      updatedAt: nowMs,
    },
  };

  const sampleCalls: CallRecord[] = [
    makeCall({ id: 'sp1', number: '+251944000111', direction: 'missed', duration: 0, timestamp: nowMs - 60_000 }),
    makeCall({ id: 'fl1', number: '+251944000222', direction: 'missed', duration: 0, timestamp: nowMs - 120_000 }),
    makeCall({ id: 'fl2', number: '+251944000222', direction: 'incoming', duration: 2, timestamp: nowMs - 180_000 }),
    makeCall({ id: 'ok1', number: '+251911223344', direction: 'missed', duration: 0, timestamp: nowMs - 90_000 }),
  ];

  assert.equal(isSpamTag('Spam'), true);
  assert.equal(isSpamTag('Telemarketer'), true);
  assert.equal(isSpamTag('Family'), false);

  const detected = detectSpamOrFlashCallers(sampleCalls, contacts);
  assert.equal(detected.spamKeys.has(spamKey), true);
  assert.equal(detected.flashKeys.has(flashKey), true);
  assert.equal(detected.allKeys.has(getContactKey('+251911223344')), false);

  const triaged = triageUnreturnedMissedCalls(sampleCalls, new Set(), new Set(), now, 7, contacts);
  assert.equal(triaged.some((item) => item.contactKey === spamKey), false);
  assert.equal(triaged.some((item) => item.contactKey === getContactKey('+251911223344')), true);

  const callsTabSrc = fs.readFileSync(path.join(ROOT, 'src/components/CallsTab.tsx'), 'utf8');
  assert.match(callsTabSrc, /Hide Spam & Flash/);
});

test('Career Share Profile formats text card with Telegram link and zero localhost URLs', () => {
  const formatted = buildCareerShareText(
    {
      uid: 'pro-1',
      name: 'Tesfish',
      title: 'Graphics Designer',
      category: 'Design & Creative',
      bio: 'Creating brand identities, posters, and mobile UI systems.',
      location: 'Addis Ababa',
      skills: ['Adobe Illustrator', 'Photoshop', 'Figma'],
      availability: 'available',
      workMode: 'hybrid',
      verified: true,
      portfolioLinks: ['https://behance.net/tesfish'],
      experience: [],
      contacts: {
        phone: '+251911223344',
        telegram: '@tesfish_design',
        email: 'tesfish@example.com',
      },
      published: true,
      ratingAvg: 4.8,
      ratingCount: 12,
      updatedAtMs: 1_760_000_000_000,
    },
    {
      categoryLabel: 'Design & Creative',
      availabilityLabel: 'Available for Hire',
      workModeLabel: 'Hybrid',
      telegramUrl: APP_TELEGRAM_URL,
    },
  );

  assert.match(formatted, /Tesfish — Graphics Designer ★ 4\.8 \(12\)/);
  assert.match(formatted, /Design & Creative · Addis Ababa · Available for Hire · Hybrid/);
  assert.match(formatted, /Skills: Adobe Illustrator, Photoshop, Figma/);
  assert.match(formatted, /Telegram: @tesfish_design/);
  assert.match(formatted, /https:\/\/t\.me\/callanalyzer_eth/);
  assert.doesNotMatch(formatted, /localhost|127\.0\.0\.1|window\.location/i);

  const careerTabSrc = fs.readFileSync(path.join(ROOT, 'src/components/CareerTab.tsx'), 'utf8');
  assert.match(careerTabSrc, /buildCareerShareText/);
  assert.doesNotMatch(careerTabSrc, /window\.location\.href/);
});

test('Career incoming message notifications wire global listener, pop toast, Android category, and deep-link to chat', () => {
  const appSrc = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf8');
  assert.match(appSrc, /subscribeCareerMessages/);
  assert.match(appSrc, /kind: 'career-message'/);
  assert.match(appSrc, /category: 'career'/);
  assert.match(appSrc, /setPendingCareerChatPeer/);

  const ctxSrc = fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8');
  assert.match(ctxSrc, /openCareerChatPeer/);
  assert.match(ctxSrc, /event\.category === 'career'/);
  assert.match(ctxSrc, /activeCareerChatPeerUid/);

  const toastSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/NotificationPopToast.tsx'),
    'utf8',
  );
  assert.match(toastSrc, /item\.kind === 'career-message'/);

  const adminSrc = fs.readFileSync(path.join(ROOT, 'src/components/AdminTab.tsx'), 'utf8');
  assert.match(adminSrc, /pendingCareerChatPeer/);
  assert.match(adminSrc, /unreadCareerCount/);

  const displayKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/notifications/AppNotificationDisplay.kt'),
    'utf8',
  );
  assert.match(displayKt, /"career" -> 0xFFFF6A00\.toInt\(\)/);
  assert.match(displayKt, /key\.startsWith\("career-"\) -> "career"/);
});

test('Schedule Reminder delivery keys isolate snoozed timestamps and validate future times cleanly', () => {
  const now = 1_760_000_000_000;
  const t1 = now + 60 * 60_000;
  const t2 = t1 + 15 * 60_000;

  // Versioned key matches exact trigger timestamp, never an older snoozed/expired fire
  const deliveredT1 = new Set([buildScheduleDeliveryKey('sched-1', t1)]);
  assert.equal(isScheduleDelivered({ id: 'sched-1', scheduledFor: t1 }, deliveredT1), true);
  assert.equal(isScheduleDelivered({ id: 'sched-1', scheduledFor: t2 }, deliveredT1), false);

  // Legacy un-versioned key still matches for backward compatibility
  assert.equal(isScheduleDelivered({ id: 'sched-legacy', scheduledFor: t2 }, new Set(['sched-legacy'])), true);

  // Future-time validation guards past/invalid inputs
  assert.deepEqual(validateScheduledTime(Number.NaN, now), {
    ok: false,
    reason: 'Choose a valid date and time.',
  });
  assert.deepEqual(validateScheduledTime(now - 5_000, now), {
    ok: false,
    reason: 'Choose a future time for the reminder.',
  });
  assert.deepEqual(validateScheduledTime(t1, now), {
    ok: true,
    scheduledFor: t1,
  });

  // Kotlin + JS wiring checks for Option A reliability fixes
  const storeKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/notifications/AppNotificationStore.kt'),
    'utf8',
  );
  assert.match(storeKt, /clearDeliveredKeysForIdLocked/);

  const displayKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/notifications/AppNotificationDisplay.kt'),
    'utf8',
  );
  assert.match(displayKt, /deliveredKeyFor\(/);
  assert.match(displayKt, /keepDisplayed: Boolean = false/);

  const pluginKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/notifications/AppNotificationsPlugin.kt'),
    'utf8',
  );
  assert.match(pluginKt, /keepDisplayed/);

  const ctxSrc = fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8');
  assert.match(ctxSrc, /for \(const item of needsDelivery\)/);
  assert.match(ctxSrc, /keepDisplayed: true/);
  assert.match(ctxSrc, /kind: 'schedule-reminder'/);

  const pickerSrc = fs.readFileSync(path.join(ROOT, 'src/components/SimpleScheduleTimePicker.tsx'), 'utf8');
  assert.match(pickerSrc, /onChangeRef\.current\(toDateTimeLocalValue/);
  assert.match(pickerSrc, /already passed/);
});

test('Ethiopian Ride & Delivery directory provides Ride 8294, Yango 8610, food delivery, and Addis couriers with 1-tap dial wiring', () => {
  assert.equal(ETHIOPIAN_RIDE_SHORT_CALLS.length, 29);
  const byId = new Map(ETHIOPIAN_RIDE_SHORT_CALLS.map((r) => [r.id, r]));

  assert.equal(byId.get('ride')?.number, '8294');
  assert.deepEqual(byId.get('ride')?.directPhones, ['+251911569862']);
  assert.equal(byId.get('feres')?.number, '6090');
  assert.equal(byId.get('yango')?.number, '8610');
  assert.equal(byId.get('zayride')?.number, '6303');
  assert.equal(byId.get('seregela')?.number, '7878');
  assert.equal(byId.get('little_ride')?.number, '7933');
  assert.equal(byId.get('adika_taxi')?.number, '8210');
  assert.equal(byId.get('nto_airport_taxi')?.number, '+251115512955');

  assert.equal(byId.get('beu_delivery')?.number, '9533');
  assert.equal(byId.get('beu_delivery')?.category, 'food');
  assert.equal(byId.get('klik')?.number, '664');
  assert.equal(byId.get('deliver_addis')?.number, '+251966935941');
  assert.equal(byId.get('deliver_addis')?.supportsPhoneOrder, false);
  assert.equal(byId.get('zmall_delivery')?.number, '+251967575757');
  assert.equal(byId.get('daily_eat')?.number, '+251111250866');

  assert.equal(byId.get('wanza_express')?.number, '9575');
  assert.deepEqual(byId.get('wanza_express')?.directPhones, ['+251986111114', '+251111690192']);
  assert.equal(byId.get('ahununu_express')?.number, '8414');
  assert.equal(byId.get('eshi_express')?.number, '670');
  assert.equal(byId.get('ethio_post')?.number, '8007');
  assert.equal(byId.get('go_express')?.number, '+251977919191');
  assert.equal(byId.get('ethio_delivery')?.number, '+251946888777');
  assert.equal(byId.get('addis_express')?.number, '+251962627762');
  assert.equal(byId.get('easy_express')?.number, '+251999313233');
  assert.equal(byId.get('yes_express')?.number, '+251911240719');

  for (const entry of ETHIOPIAN_RIDE_SHORT_CALLS) {
    assert.ok(['ride', 'food', 'courier', 'motors'].includes(entry.category));
    assert.match(entry.number, /^(?:\d{3,4}|\+251\d{9})$/);
    assert.ok(entry.amharicLabel.trim().length > 0);
    assert.ok((entry.serviceLabel ?? entry.hours)?.trim());
    assert.ok(entry.coverage.trim().length > 0);
    assert.equal(toDialableUssdHref(entry.number), `tel:${entry.number}`);
    for (const phone of entry.directPhones) {
      assert.match(phone, /^\+251\d{9}$/);
      assert.equal(toDialableUssdHref(phone), `tel:${phone}`);
    }
  }

  const rideModalSrc = fs.readFileSync(path.join(ROOT, 'src/components/RideDeliveryModal.tsx'), 'utf8');
  assert.match(rideModalSrc, /ETHIOPIAN_RIDE_SHORT_CALLS/);
  assert.match(rideModalSrc, /label:\s*'Ride'/);
  assert.match(rideModalSrc, /label:\s*'Food'/);
  assert.match(rideModalSrc, /label:\s*'Package'/);
  assert.match(rideModalSrc, /expandedId/);
  assert.match(rideModalSrc, /Details for/);

  const ussdModalSrc = fs.readFileSync(path.join(ROOT, 'src/components/CarrierUssdModal.tsx'), 'utf8');
  assert.doesNotMatch(ussdModalSrc, /activeCategory === 'rides'/);

  const usageTabSrc = fs.readFileSync(path.join(ROOT, 'src/components/UsageTab.tsx'), 'utf8');
  assert.match(usageTabSrc, /RideDeliveryModal/);
  assert.match(usageTabSrc, /ServicesGrid.*onTransport=.setTransport/);

  const callsTabSrc = fs.readFileSync(path.join(ROOT, 'src/components/CallsTab.tsx'), 'utf8');
  assert.match(callsTabSrc, /RideDeliveryModal/);
  assert.match(callsTabSrc, /ServicesGrid.*onTransport=.setTransport/);

  const quickActionsSrc = fs.readFileSync(path.join(ROOT, 'src/components/QuickActionsMenu.tsx'), 'utf8');
  assert.match(quickActionsSrc, /Ride &amp; Delivery|Ride & Delivery/);
  assert.match(quickActionsSrc, /8610 Yango/);
  assert.match(quickActionsSrc, /onOpenRides/);
});

test('Motors supports primary and alternate contacts and local number search', () => {
  const entries = ETHIOPIAN_RIDE_SHORT_CALLS.filter(item => item.category === 'motors');
  assert.deepEqual(Object.fromEntries(entries.map(item => [item.id,
    [item.number, item.alternateCode, ...item.directPhones, item.email].filter(Boolean)])), {
    tolo: ['9558', 'info@tolotransport.com'],
    moteregna: ['6633', '+251942526798', 'info@moteregnatransport.com'],
    motorride: ['+251969000001'],
    'addis-motor-taxi': ['9530', '6303'],
    'agent-delivery': ['8284'],
    motobike: ['+251931323328'],
    dodai: ['+251944080088', '+251944090099'],
  });
  assert.ok(serviceMatches('094 409-0099', '+251944090099'));
  assert.ok(serviceMatches('TOLO', 'Tolo Transport'));
  assert.ok(serviceMatches('*123#', '*123#'));
  assert.equal(serviceMatches('094 409-0099', '+251944080088'), false);
});
test('Usage page Option B improvements: filtered SIM stats, per-contact search & 10-call cap, prioritized Bundles, categorized Services, and Merge in Contacts', () => {
  const usageTabSrc = fs.readFileSync(path.join(ROOT, 'src/components/UsageTab.tsx'), 'utf8');
  assert.match(usageTabSrc, /simStats\(filtered\)/);
  assert.match(usageTabSrc, /usageContactSearch/);
  assert.match(usageTabSrc, /contact\.calls\.slice\(0,\s*10\)/);
  assert.match(usageTabSrc, /openUsageSection === 'bundle_insights'/);
  const grid = fs.readFileSync(path.join(ROOT, 'src/components/ServicesGrid.tsx'), 'utf8');
  for (const label of ['Emergency','Mobile codes','Motors','Rides','Food','Parcels']) {
    assert.ok(grid.includes(label));
  }
  assert.doesNotMatch(usageTabSrc, /Merge Two Numbers Into One Contact/);

  // Ensure active SIM bundle cards appear before the collapsible 30-day split & savings card
  const bundleCardsIdx = usageTabSrc.indexOf('computeBundleStatus(sim, bundle');
  const collapsibleInsightsIdx = usageTabSrc.indexOf("openUsageSection === 'bundle_insights'");
  assert.ok(bundleCardsIdx > 0 && collapsibleInsightsIdx > 0);
  // Ensure the rendered JSX card comes after active SIM bundle cards
  const renderedInsightsIdx = usageTabSrc.indexOf('30-Day Carrier Split & Savings Tips');
  assert.ok(renderedInsightsIdx > bundleCardsIdx);

  const savedContactsSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/SavedContactsSection.tsx'),
    'utf8',
  );
  assert.match(savedContactsSrc, /Merge Two Numbers Into One Contact/);
  assert.match(savedContactsSrc, /mergeContacts/);
  assert.match(savedContactsSrc, /__named__/);
  assert.match(savedContactsSrc, /__phone_only__/);
  assert.match(savedContactsSrc, /Named only/);
});

test('Wishes & Alerts uses Focused 3-tab layout, opens fast with deferred tabs, and WishComposer supports platform selection with pre-filled deep links', () => {
  const typesSrc = fs.readFileSync(path.join(ROOT, 'src/types/call.ts'), 'utf8');
  assert.doesNotMatch(typesSrc, /WishesAlertsLayout/);

  const ctxSrc = fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8');
  assert.doesNotMatch(ctxSrc, /WISHES_ALERTS_LAYOUT_KEY/);
  assert.doesNotMatch(ctxSrc, /setWishesAlertsLayout/);

  const settingsSrc = fs.readFileSync(path.join(ROOT, 'src/components/SettingsTab.tsx'), 'utf8');
  assert.doesNotMatch(settingsSrc, /wishesAlertsLayoutOptions/);
  assert.doesNotMatch(settingsSrc, /Wishes &amp; Alerts Style/);

  const appSrc = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf8');
  assert.match(appSrc, /remindersWarmed/);

  const remindersSrc = fs.readFileSync(path.join(ROOT, 'src/components/RemindersModal.tsx'), 'utf8');
  assert.doesNotMatch(remindersSrc, /isFocusedLayout/);
  assert.match(remindersSrc, /secondaryTabsReady/);
  assert.match(remindersSrc, /startTransition/);
  assert.match(remindersSrc, /label: 'Follow-ups'/);
  assert.match(remindersSrc, /label: 'Wishes'/);
  assert.match(remindersSrc, /label: 'Reconnect'/);
  assert.doesNotMatch(remindersSrc, /label: 'Reports'/);
  assert.match(remindersSrc, /MoreHorizontal/);
  assert.match(remindersSrc, /openActionMenuKey/);
  assert.match(remindersSrc, /formatMutedAlertLabel/);
  assert.doesNotMatch(remindersSrc, /max-h-64 overflow-y-auto/);
  assert.match(remindersSrc, /fullWidth/);
  assert.match(remindersSrc, /autoScroll=\{false\}/);
  assert.match(remindersSrc, /showSublabel/);

  const wishSrc = fs.readFileSync(path.join(ROOT, 'src/components/WishComposerModal.tsx'), 'utf8');
  assert.match(wishSrc, /Send via/);
  assert.match(wishSrc, /grid-flow-col auto-cols-fr/);
  assert.match(wishSrc, /selectedPlatform/);
  assert.match(wishSrc, /buildTelegramReplyHref/);
  assert.match(wishSrc, /buildWhatsAppReplyHref/);
  assert.match(wishSrc, /handleSendSelected/);
  assert.match(wishSrc, /openDeepLinkSync/);
  assert.equal(fs.existsSync(path.join(ROOT, 'src/components/QuickWishModal.tsx')), false);
});

test('Usage Packages tab replaces Bundles wording and collapses SIM package/budget editing by default', () => {
  const i18nSrc = fs.readFileSync(path.join(ROOT, 'src/lib/i18n.ts'), 'utf8');
  assert.match(i18nSrc, /'usage\.tabBundles':\s*'Packages'/);
  assert.match(i18nSrc, /'usage\.tabBundles':\s*'ፓኬጆች'/);
  assert.match(i18nSrc, /'usage\.bundleAlertTitle':\s*'Voice Package Alert'/);

  const usageTabSrc = fs.readFileSync(path.join(ROOT, 'src/components/UsageTab.tsx'), 'utf8');
  assert.match(usageTabSrc, /Voice Packages & SIM Budgets/);
  assert.match(usageTabSrc, /Open Voice Packages/);
  assert.match(usageTabSrc, /Package name/);
  assert.match(usageTabSrc, /Budget \/ Price \(ETB\)/);
  assert.match(usageTabSrc, /aria-controls=\{editorPanelId\}/);
  assert.doesNotMatch(usageTabSrc, /\(isEditing \|\| !bundle\.enabled\)/);
});

test('Google Cloud Run backend hosting enables trust proxy, health telemetry, auto webhook origin, and live apiBase card', () => {
  const serverSrc = fs.readFileSync(path.join(ROOT, 'server.ts'), 'utf8');
  assert.match(serverSrc, /app\.set\('trust proxy',\s*1\)/);
  assert.match(serverSrc, /telegramConfigured:/);

  const botSrc = fs.readFileSync(path.join(ROOT, 'server/telegramBot.ts'), 'utf8');
  assert.match(botSrc, /function resolvePublicOriginForRequest/);
  assert.match(botSrc, /resolvePublicOriginForRequest\(req\)/);

  const backendCardSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/VercelBackendCard.tsx'),
    'utf8',
  );
  assert.match(backendCardSrc, /Google Cloud Run Backend/);
  assert.match(backendCardSrc, /testApiServerHealth/);
  assert.match(backendCardSrc, /setConfiguredApiBaseUrl/);
  assert.doesNotMatch(backendCardSrc, /express-ten-lyart\.vercel\.app/);
  assert.equal(fs.existsSync(path.join(ROOT, 'docs/CLOUD_RUN_DEPLOY.md')), true);
});

test('Mobile bottom nav supports Classic dock plus 3 Floating Pill modes with scroll hysteresis and Icons Only option', () => {
  // 1. Scroll direction hysteresis suppresses micro-jitter and reveals near top or upward flick
  let state = { ...INITIAL_SCROLL_DIRECTION_STATE };
  // Near top (<= 36px) stays visible
  state = computeNextScrollHideState(state, 30);
  assert.equal(state.hidden, false);
  // Small downward nudge (+12px) doesn't hide prematurely
  state = computeNextScrollHideState(state, 42);
  assert.equal(state.hidden, false);
  // Cumulative downward scroll past 24px above 52px triggers hide/compact
  state = computeNextScrollHideState(state, 82);
  assert.equal(state.hidden, true);
  // Tiny 6px bounce upward does not flicker bar back open
  state = computeNextScrollHideState(state, 76);
  assert.equal(state.hidden, true);
  // Meaningful upward scroll (>= 12px) reveals bar again
  state = computeNextScrollHideState(state, 60);
  assert.equal(state.hidden, false);
  // Returning near top always keeps bar visible
  state = computeNextScrollHideState(state, 120);
  assert.equal(state.hidden, true);
  state = computeNextScrollHideState(state, 20);
  assert.equal(state.hidden, false);

  // 2. Verify all 4 modes + Pill Labels toggle are wired across MobileBottomNav & SettingsTab
  const navSrc = fs.readFileSync(path.join(ROOT, 'src/components/MobileBottomNav.tsx'), 'utf8');
  assert.match(navSrc, /style === 'classic'/);
  assert.match(navSrc, /style === 'auto-hide'/);
  assert.match(navSrc, /style === 'compact-scroll'/);
  assert.match(navSrc, /data-nav-style=\{style\}/);
  assert.match(navSrc, /rounded-full/);

  const settingsSrc = fs.readFileSync(path.join(ROOT, 'src/components/SettingsTab.tsx'), 'utf8');
  assert.match(settingsSrc, /<AppearanceCompactPanel \/>/);

  const appearanceSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/AppearanceCompactPanel.tsx'),
    'utf8',
  );
  assert.match(appearanceSrc, /Bottom Nav Bar/);
  assert.match(appearanceSrc, /'classic'/);
  assert.match(appearanceSrc, /'floating'/);
  assert.match(appearanceSrc, /'auto-hide'/);
  assert.match(appearanceSrc, /'compact-scroll'/);
  assert.match(appearanceSrc, /Pill Labels/);
  assert.match(appearanceSrc, /With Labels/);
  assert.match(appearanceSrc, /Icons Only/);
});

test('Tab switching performance Option B: inactive freeze comparator, idle/pointer prefetch, startTransition, isolated scroll state, and Analytics chart stagger', () => {
  const sharedArr = [1, 2, 3];
  // Hidden tab freezes re-renders even when props/context references change
  assert.equal(
    areActiveTabPropsEqual(
      { isActive: false, count: 1, items: sharedArr },
      { isActive: false, count: 99, items: [4, 5] },
    ),
    true,
  );
  // Becoming active or inactive always triggers a clean transition render
  assert.equal(
    areActiveTabPropsEqual<{ isActive: boolean; count: number; items: number[] }>(
      { isActive: false, count: 1, items: sharedArr },
      { isActive: true, count: 1, items: sharedArr },
    ),
    false,
  );
  assert.equal(
    areActiveTabPropsEqual<{ isActive: boolean; count: number; items: number[] }>(
      { isActive: true, count: 1, items: sharedArr },
      { isActive: false, count: 1, items: sharedArr },
    ),
    false,
  );
  // Active tab skips only when all props stay identical
  assert.equal(
    areActiveTabPropsEqual(
      { isActive: true, count: 1, items: sharedArr },
      { isActive: true, count: 1, items: sharedArr },
    ),
    true,
  );
  assert.equal(
    areActiveTabPropsEqual(
      { isActive: true, count: 1, items: sharedArr },
      { isActive: true, count: 2, items: sharedArr },
    ),
    false,
  );

  // Verify AppShell wires idle + pointer prefetch, non-blocking startTransition, isolated scroll, and isActive on every tab
  const appSrc = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf8');
  assert.match(appSrc, /prefetchTabChunk\('analytics'\)/);
  assert.match(appSrc, /prefetchTabChunk\('usage'\)/);
  assert.match(appSrc, /queue\.shift\(\)/);
  assert.match(appSrc, /startTabTransition/);
  assert.match(appSrc, /pendingNavTab/);
  assert.doesNotMatch(appSrc, /useScrollHideOnScroll/);
  assert.match(appSrc, /<AnalyticsTab[\s\S]*isActive=\{activeTab === 'analytics'\}/);
  assert.match(appSrc, /<UsageTab[\s\S]*isActive=\{activeTab === 'usage'\}/);
  assert.match(appSrc, /<EthiopianCalendarView[\s\S]*isActive=\{activeTab === 'calendar'\}/);
  assert.match(appSrc, /<CareerTab isActive=\{activeTab === 'career'\}/);
  assert.match(appSrc, /<SettingsTab[\s\S]*isActive=\{activeTab === 'settings'\}/);
  assert.match(appSrc, /<AdminTab isActive=\{activeTab === 'admin'\}/);

  // MobileBottomNav owns scroll state internally and pre-warms tab chunks on pointerDown
  const navSrc = fs.readFileSync(path.join(ROOT, 'src/components/MobileBottomNav.tsx'), 'utf8');
  assert.match(navSrc, /useScrollHideOnScroll/);
  assert.match(navSrc, /onPointerDown=\{\(\) => onPrefetchTab\?\.\(tab\.key\)\}/);

  // Every main tab uses areActiveTabPropsEqual, and Analytics staggers chart mount by 1 animation frame
  for (const tabFile of [
    'src/components/CallsTab.tsx',
    'src/components/AnalyticsTab.tsx',
    'src/components/UsageTab.tsx',
    'src/components/EthiopianCalendarView.tsx',
    'src/components/CareerTab.tsx',
    'src/components/SettingsTab.tsx',
    'src/components/AdminTab.tsx',
  ]) {
    const src = fs.readFileSync(path.join(ROOT, tabFile), 'utf8');
    assert.match(src, /areActiveTabPropsEqual/, `${tabFile} should use areActiveTabPropsEqual`);
  }

  const analyticsSrc = fs.readFileSync(path.join(ROOT, 'src/components/AnalyticsTab.tsx'), 'utf8');
  assert.match(analyticsSrc, /chartsReady/);
  assert.match(analyticsSrc, /requestAnimationFrame/);
});

test('Carrier-agnostic Dual-SIM auto-detection (MCC/MNC 636-01/02), slot swapping, and per-SIM privacy filtering across web and Android', () => {
  // 1. Reliable MCC/MNC and fallback carrier detection regardless of slot order
  assert.equal(detectSimCarrierFromNative({ mcc: '636', mnc: '01' }), 'ETC');
  assert.equal(detectSimCarrierFromNative({ mcc: '636', mnc: '1' }), 'ETC');
  assert.equal(detectSimCarrierFromNative({ mcc: '636', mnc: '02' }), 'SFC');
  assert.equal(detectSimCarrierFromNative({ mcc: '636', mnc: '2' }), 'SFC');
  assert.equal(
    detectSimCarrierFromNative({ carrierName: 'Safaricom Ethiopia', displayName: 'SIM 1' }),
    'SFC',
  );
  assert.equal(
    detectSimCarrierFromNative({ carrierName: 'Ethio Telecom', displayName: 'SIM 2' }),
    'ETC',
  );
  assert.equal(detectSimCarrierFromNative({ mcc: '310', mnc: '410', carrierName: 'AT&T' }), 'other');

  // 2. Auto-detection supports swapped SIMs (SIM 1 = SFC, SIM 2 = ETC), preserves custom user labels, and updates default rates/idle bundles
  const detectedSwapped = applyDetectedSimsToConfig({
    activeSims: [
      { slot: 'SIM 1', mcc: '636', mnc: '02', carrierName: 'Safaricom' },
      { slot: 'SIM 2', mcc: '636', mnc: '01', carrierName: 'ethio telecom' },
    ],
    simLabels: { sim1Label: 'Work', sim2Label: 'SFC' },
    simCarriers: DEFAULT_SIM_CARRIERS,
    tariffs: DEFAULT_TARIFFS,
    voiceBundles: DEFAULT_VOICE_BUNDLES,
  });
  assert.equal(detectedSwapped.changed, true);
  assert.equal(detectedSwapped.simCarriers.sim1, 'SFC');
  assert.equal(detectedSwapped.simCarriers.sim2, 'ETC');
  assert.equal(detectedSwapped.simLabels.sim1Label, 'Work'); // custom label preserved!
  assert.equal(detectedSwapped.simLabels.sim2Label, 'ETC'); // carrier label updated from SFC -> ETC!
  assert.equal(detectedSwapped.tariffs.sim1RatePerMin, 0.55); // SFC rate on SIM 1
  assert.equal(detectedSwapped.tariffs.sim2RatePerMin, 0.5); // ETC rate on SIM 2
  assert.equal(detectedSwapped.voiceBundles.sim1.name, 'SFC Weekly 120 Min');
  assert.equal(detectedSwapped.voiceBundles.sim2.name, 'ETC Weekly 100 Min');

  // Custom user tariff rates must NOT be overwritten during auto-detection
  const customTariffApplied = applyDetectedSimsToConfig({
    activeSims: [{ slot: 'SIM 1', mcc: '636', mnc: '02' }],
    simLabels: { sim1Label: 'SIM 1', sim2Label: 'SIM 2' },
    simCarriers: DEFAULT_SIM_CARRIERS,
    tariffs: { ...DEFAULT_TARIFFS, sim1RatePerMin: 0.42 },
    voiceBundles: DEFAULT_VOICE_BUNDLES,
  });
  assert.equal(customTariffApplied.tariffs.sim1RatePerMin, 0.42);
  assert.equal(customTariffApplied.simCarriers.sim1, 'SFC');

  // 3. resolveSimSlotCarrier never blindly assumes SIM 1 = ETC or SIM 2 = SFC
  assert.equal(
    resolveSimSlotCarrier('SIM 1', { sim1Label: 'Work', sim2Label: 'Personal' }, { sim1: 'SFC', sim2: 'ETC' }),
    'SFC',
  );
  assert.equal(
    resolveSimSlotCarrier('SIM 2', { sim1Label: 'Work', sim2Label: 'Personal' }, { sim1: 'SFC', sim2: 'ETC' }),
    'ETC',
  );
  assert.equal(
    resolveSimSlotCarrier('SIM 1', { sim1Label: 'Work', sim2Label: 'Personal' }, DEFAULT_SIM_CARRIERS),
    'other',
  );

  // 4. Swap SIM 1 <-> SIM 2 swaps labels, carriers, tariffs, voice bundles, and enabled states atomically
  const swapped = swapSimSlotsConfig({
    simLabels: { sim1Label: 'ETC Work', sim2Label: 'SFC Personal' },
    simCarriers: { sim1: 'ETC', sim2: 'SFC' },
    tariffs: { sim1RatePerMin: 0.5, sim2RatePerMin: 0.55, billingMode: 'per-second', monthlyBudgetEtb: 600 },
    voiceBundles: DEFAULT_VOICE_BUNDLES,
    simSyncPrefs: { sim1Enabled: true, sim2Enabled: false },
  });
  assert.deepEqual(swapped.simLabels, { sim1Label: 'SFC Personal', sim2Label: 'ETC Work' });
  assert.deepEqual(swapped.simCarriers, { sim1: 'SFC', sim2: 'ETC' });
  assert.equal(swapped.tariffs.sim1RatePerMin, 0.55);
  assert.equal(swapped.tariffs.sim2RatePerMin, 0.5);
  assert.equal(swapped.voiceBundles.sim1.name, DEFAULT_VOICE_BUNDLES.sim2.name);
  assert.equal(swapped.voiceBundles.sim2.name, DEFAULT_VOICE_BUNDLES.sim1.name);
  assert.deepEqual(swapped.simSyncPrefs, { sim1Enabled: false, sim2Enabled: true });

  // 5. Per-SIM privacy filter hides disabled SIM calls cleanly without touching untagged or enabled SIM calls
  const now = Date.now();
  const dualSimCalls = [
    {
      id: 'c1',
      number: '0711223344',
      name: 'SFC Contact',
      direction: 'outgoing' as const,
      sim: 'SIM 1' as const,
      timestamp: now - 1000,
      duration: 25200,
      note: null,
      tag: null,
    },
    {
      id: 'c2',
      number: '0911223344',
      name: 'ETC Contact',
      direction: 'outgoing' as const,
      sim: 'SIM 2' as const,
      timestamp: now - 2000,
      duration: 25200,
      note: null,
      tag: null,
    },
    {
      id: 'c3',
      number: '0112233445',
      name: null,
      direction: 'incoming' as const,
      sim: null,
      timestamp: now - 3000,
      duration: 60,
      note: null,
      tag: null,
    },
  ];
  assert.deepEqual(
    filterCallsByEnabledSims(dualSimCalls, { sim1Enabled: true, sim2Enabled: false }).map((c) => c.id),
    ['c1', 'c3'],
  );
  assert.deepEqual(
    filterCallsByEnabledSims(dualSimCalls, { sim1Enabled: false, sim2Enabled: true }).map((c) => c.id),
    ['c2', 'c3'],
  );
  assert.deepEqual(
    filterCallsByEnabledSims(dualSimCalls, DEFAULT_SIM_SYNC_PREFS).map((c) => c.id),
    ['c1', 'c2', 'c3'],
  );

  // 6. Bundle savings advice targets the real carrier's SIM slot (even when SIM 1 = SFC and SIM 2 = ETC) and respects paused SIMs
  const adviceSwapped = computeBundleSavingsAdvice(
    dualSimCalls,
    { sim1RatePerMin: 0.55, sim2RatePerMin: 0.5, billingMode: 'per-second', monthlyBudgetEtb: 600 },
    DEFAULT_VOICE_BUNDLES,
    { sim1Label: 'Work', sim2Label: 'Personal' },
    { sim1: 'SFC', sim2: 'ETC' },
    DEFAULT_SIM_SYNC_PREFS,
  );
  const sfcRec = adviceSwapped.find((r) => r.carrier === 'SFC');
  const etcRec = adviceSwapped.find((r) => r.carrier === 'ETC');
  assert.equal(sfcRec?.targetSlotKey, 'sim1');
  assert.equal(etcRec?.targetSlotKey, 'sim2');

  // When SIM 2 (ETC) is paused, its calls and bundle alerts are completely excluded
  const pausedSim2Bundles = {
    sim1: { ...DEFAULT_VOICE_BUNDLES.sim1, enabled: false },
    sim2: {
      ...DEFAULT_VOICE_BUNDLES.sim2,
      enabled: true,
      startedAt: now - 10 * 86_400_000,
      expiresAt: now - 1000,
    },
  };
  assert.equal(
    getActiveBundleAlerts(
      pausedSim2Bundles,
      dualSimCalls,
      DEFAULT_TARIFFS,
      { sim1Label: 'SFC', sim2Label: 'ETC' },
      now,
      { sim1Enabled: true, sim2Enabled: false },
    ).length,
    0,
  );
  const widgetSnapshotSim2Paused = buildHomeWidgetSnapshot({
    calls: filterCallsByEnabledSims(dualSimCalls, { sim1Enabled: true, sim2Enabled: false }),
    dismissedMissedIds: new Set(),
    voiceBundles: pausedSim2Bundles,
    simSyncPrefs: { sim1Enabled: true, sim2Enabled: false },
    uiLang: 'en',
    isDark: false,
  });
  assert.equal(widgetSnapshotSim2Paused.bundleStatusLevel, 'none');

  // 7. Verify Android native Kotlin plugin implements MCC/MNC carrier detection & per-SIM filtering
  const readerKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogReader.kt'),
    'utf8',
  );
  assert.match(readerKt, /detectEthiopianCarrier/);
  assert.match(readerKt, /cleanMcc == "636"/);
  assert.match(readerKt, /cleanMnc == "01"/);
  assert.match(readerKt, /cleanMnc == "02"/);
  assert.match(readerKt, /effectiveSim1Enabled/);
  assert.match(readerKt, /effectiveSim2Enabled/);
  assert.match(readerKt, /!syncStore\.isSimEnabled\(sim\)/);

  const storeKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogSyncStore.kt'),
    'utf8',
  );
  assert.match(storeKt, /KEY_SIM1_ENABLED/);
  assert.match(storeKt, /KEY_SIM2_ENABLED/);
  assert.match(storeKt, /fun isSimEnabled\(simSlot: String\?\)/);

  const engineKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogSyncEngine.kt'),
    'utf8',
  );
  assert.match(engineKt, /!store\.isSimEnabled\(call\.sim\)/);

  const pluginKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogSyncPlugin.kt'),
    'utf8',
  );
  assert.match(pluginKt, /call\.getBoolean\("sim1Enabled"\)/);
  assert.match(pluginKt, /call\.getBoolean\("sim2Enabled"\)/);
});

test('Telegram bot deep-link login challenge, confirmation guard, token signing, and Connect Google merge stay consistent', () => {
  const secret = 'unit-test-telegram-login-secret';
  const challenge = createTelegramLoginChallenge({
    lang: 'am',
    mode: 'login',
    signingSecret: secret,
  });

  // 1. Challenge nonce & start parameter obey Telegram deep-link rules (<= 64 chars, 32-hex nonce)
  assert.match(challenge.nonce, /^[a-f0-9]{32}$/);
  assert.equal(challenge.startParam, `login_${challenge.nonce}`);
  assert.ok(challenge.startParam.length <= 64);
  assert.equal(verifyTelegramPollToken(challenge.nonce, challenge.pollToken, secret).valid, true);
  assert.equal(verifyTelegramPollToken(challenge.nonce, 'tampered.token', secret).valid, false);

  // Pending before bot /start & confirm
  const initialStatus = getTelegramLoginChallengeStatus(challenge.nonce, challenge.pollToken, secret);
  assert.equal(initialStatus.validToken, true);
  assert.equal(initialStatus.status, 'pending');

  // 2. Tampered /start nonce is safely ignored with expired message
  const tamperedStart = resolveTelegramLoginStartCommand(
    '/start login_00000000000000000000000000000000',
    { id: 1001, first_name: 'Abebe', username: 'abebe_eth' },
    'english',
    secret,
  );
  assert.equal(tamperedStart.handled, true);
  assert.match(tamperedStart.reply?.text ?? '', /expired|አልፎበታል/i);

  // 3. Valid /start login_<nonce> records initiator & returns inline confirm/cancel keyboard
  const startOutcome = resolveTelegramLoginStartCommand(
    `/start ${challenge.startParam}`,
    { id: 777001, first_name: 'Abebe', last_name: 'K', username: 'abebe_eth' },
    'amharic',
    secret,
  );
  assert.equal(startOutcome.handled, true);
  assert.match(startOutcome.reply?.text ?? '', /Abebe K/);
  const confirmBtn = startOutcome.reply?.reply_markup?.inline_keyboard[0]?.[0];
  const cancelBtn = startOutcome.reply?.reply_markup?.inline_keyboard[0]?.[1];
  const confirmCb = confirmBtn && 'callback_data' in confirmBtn ? confirmBtn.callback_data : undefined;
  const cancelCb = cancelBtn && 'callback_data' in cancelBtn ? cancelBtn.callback_data : undefined;
  assert.equal(confirmCb, `tgauth:confirm:${challenge.nonce}`);
  assert.equal(cancelCb, `tgauth:cancel:${challenge.nonce}`);

  // 4. Different Telegram account cannot hijack someone else's confirmation button
  const hijackAttempt = resolveTelegramLoginCallback(
    confirmCb!,
    { id: 999888, first_name: 'Intruder', username: 'intruder' },
    'english',
    'https://callanalyzer.example',
  );
  assert.equal(hijackAttempt.handled, true);
  assert.match(hijackAttempt.reply?.text ?? '', /different Telegram account/i);
  assert.equal(
    getTelegramLoginChallengeStatus(challenge.nonce, challenge.pollToken, secret).status,
    'pending',
  );

  // 5. Real initiator confirms -> approved + valid HMAC-signed Telegram session token
  const approvedOutcome = resolveTelegramLoginCallback(
    confirmCb!,
    { id: 777001, first_name: 'Abebe', last_name: 'K', username: 'abebe_eth' },
    'english',
    'https://callanalyzer.example',
  );
  assert.equal(approvedOutcome.handled, true);
  assert.match(approvedOutcome.reply?.text ?? '', /Signed in as/);

  const approvedStatus = getTelegramLoginChallengeStatus(challenge.nonce, challenge.pollToken, secret);
  assert.equal(approvedStatus.validToken, true);
  assert.equal(approvedStatus.status, 'approved');
  assert.equal(approvedStatus.user?.uid, 'tg:777001');
  assert.equal(approvedStatus.user?.username, 'abebe_eth');
  assert.ok(approvedStatus.sessionToken);

  const verifiedUser = verifyTelegramSessionToken(approvedStatus.sessionToken!, secret);
  assert.ok(verifiedUser);
  assert.equal(verifiedUser.uid, 'tg:777001');
  assert.equal(verifiedUser.telegramId, 777001);
  assert.equal(verifyTelegramSessionToken(`${approvedStatus.sessionToken!}x`, secret), null);

  // 6. Cancel path marks challenge cancelled cleanly
  const cancelChallenge = createTelegramLoginChallenge({ lang: 'en', mode: 'login', signingSecret: secret });
  resolveTelegramLoginStartCommand(
    `/start ${cancelChallenge.startParam}`,
    { id: 555002, first_name: 'Sara' },
    'english',
    secret,
  );
  const cancelledOutcome = resolveTelegramLoginCallback(
    `tgauth:cancel:${cancelChallenge.nonce}`,
    { id: 555002, first_name: 'Sara' },
    'english',
  );
  assert.equal(cancelledOutcome.handled, true);
  assert.match(cancelledOutcome.reply?.text ?? '', /cancelled/i);
  assert.equal(
    getTelegramLoginChallengeStatus(cancelChallenge.nonce, cancelChallenge.pollToken, secret).status,
    'cancelled',
  );

  // 7. Expired challenge reports expired status cleanly
  const expiredChallenge = createTelegramLoginChallenge({
    lang: 'en',
    nowMs: Date.now() - 20 * 60_000,
    signingSecret: secret,
  });
  const expiredStatus = getTelegramLoginChallengeStatus(
    expiredChallenge.nonce,
    expiredChallenge.pollToken,
    secret,
  );
  assert.equal(expiredStatus.validToken, true);
  assert.equal(expiredStatus.status, 'expired');

  // 8. Client wiring & strict Firebase Rules integrity
  // The store is CallsContext.tsx plus the helpers it moved into src/store/persistence/.
  const persistenceDir = path.join(ROOT, 'src/store/persistence');
  const ctxSrc = [
    fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8'),
    ...fs
      .readdirSync(persistenceDir)
      .filter((f) => f.endsWith('.ts'))
      .sort()
      .map((f) => fs.readFileSync(path.join(persistenceDir, f), 'utf8')),
  ].join('\n');
  assert.match(ctxSrc, /providerId:\s*'telegram'/);
  assert.match(ctxSrc, /mergeTelegramWorkspaceIntoGoogleUid/);
  assert.match(ctxSrc, /connectGoogleFromTelegram/);
  assert.match(ctxSrc, /PROJECT_UID_MIGRATION_KEY/);
  assert.match(ctxSrc, /captureLegacyUidForEmail/);
  assert.match(ctxSrc, /peekLegacyUidForEmail/);

  const profileSetupSrc = fs.readFileSync(path.join(ROOT, 'src/components/ProfileSetupModal.tsx'), 'utf8');
  assert.match(profileSetupSrc, /isMandatoryGoogleStep/);
  assert.match(profileSetupSrc, /Connect Google & Finish/);

  const appSrc = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf8');
  assert.match(appSrc, /profileSetupUid/);

  const authFormSrc = fs.readFileSync(path.join(ROOT, 'src/components/AuthForm.tsx'), 'utf8');
  assert.match(authFormSrc, /Continue with Telegram/);
  assert.match(authFormSrc, /completeTelegramSignIn/);

  const settingsSrc = fs.readFileSync(path.join(ROOT, 'src/components/SettingsTab.tsx'), 'utf8');
  assert.match(settingsSrc, /connectGoogleFromTelegram/);

  const botServerSrc = fs.readFileSync(path.join(ROOT, 'server/telegramBot.ts'), 'utf8');
  assert.match(botServerSrc, /req\.query\.pollToken/);
  assert.match(ctxSrc, /\/api\/auth\/telegram\/status\?nonce=.*pollToken=/);

  const rulesSrc = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');
  assert.match(rulesSrc, /isSignedIn\(\) && request\.auth\.token\.email_verified == true/);
  assert.doesNotMatch(rulesSrc, /tg:/);
});

test('Higgsfield Video Mode integrates 4 creative packs, bilingual scripts, SFX, social copy, and collapsible CLI prompt generator', () => {
  assert.equal(PROMO_HIGGSFIELD_PACKS.length, 4);
  const packIds = PROMO_HIGGSFIELD_PACKS.map((p) => p.id);
  assert.deepEqual(packIds, ['editorialCollage', 'paperDiorama', 'channelMotion', 'studioCover']);

  // Every Higgsfield scene is registered with Amharic + English narration lines and SFX cues
  const allSceneIds = Object.keys(PROMO_HIGGSFIELD_SCENE_CATALOG);
  assert.equal(allSceneIds.length, 16);
  for (const id of allSceneIds) {
    assert.equal(isPromoHiggsfieldSceneId(id), true);
    assert.ok(AMHARIC_HIGGSFIELD_SCENE_LINES[id as keyof typeof AMHARIC_HIGGSFIELD_SCENE_LINES]?.trim().length > 8);
    assert.ok(ENGLISH_HIGGSFIELD_SCENE_LINES[id as keyof typeof ENGLISH_HIGGSFIELD_SCENE_LINES]?.trim().length > 8);
    assert.ok(AMHARIC_SCENE_LINES[id]?.trim().length > 8, `Missing Amharic promoAudio line for ${id}`);
    assert.ok(ENGLISH_SCENE_LINES[id]?.trim().length > 8, `Missing English promoAudio line for ${id}`);
  }
  assert.equal(isPromoHiggsfieldSceneId('not_a_higgsfield_scene'), false);

  for (const pack of PROMO_HIGGSFIELD_PACKS) {
    assert.equal(getPromoHiggsfieldPackById(pack.id).id, pack.id);
    let cursor = 0;
    const timeline = pack.scenes.map((s) => {
      const startSec = cursor;
      cursor += s.durationSec;
      return { id: s.id, startSec, endSec: cursor, durationSec: s.durationSec };
    });
    const sfx = buildPromoSfxTimeline(timeline);
    assert.ok(sfx.length >= pack.scenes.length * 2, `Expected SFX cues for ${pack.id}`);

    const caption = buildSocialPostCaption({
      contentType: 'higgsfield',
      storyId: 'interview',
      higgsfieldPackId: pack.id,
      ctaText: 'Download Call Analyzer - ETH',
      downloadUrl: APP_TELEGRAM_URL,
      socialHandle: '@callanalyzer_eth',
      lang: 'both',
    });
    assert.match(caption, /#CallAnalyzerETH/);
    assert.match(caption, /@callanalyzer_eth/);

    const cli = buildHiggsfieldCliPack({
      packId: pack.id,
      aspectRatio: '9:16',
      headline: pack.defaultHeadline,
      ctaText: 'Download Now',
      socialHandle: '@callanalyzer_eth',
    });
    assert.match(cli.thumbnailPrompt, /higgsfield generate create nano_banana_pro/);
    assert.match(cli.photoshootCmd, /higgsfield product-photoshoot create --mode/);
    const parsedScript = JSON.parse(cli.facelessScriptJson) as {
      genre: string;
      style: string;
      arc: { hook: number; build: number[]; turn: number; payoff: number };
      blocks: Array<{ vo_line: string; shots: string[] }>;
    };
    assert.equal(parsedScript.genre, 'education');
    assert.equal(parsedScript.blocks.length, 4);
    assert.ok(parsedScript.blocks[0].shots[0].startsWith('WIDE:'));
  }

  // Verify PromoVideoStudio & promoSceneRenderer wire Higgsfield Video Mode + collapsible CLI drawer
  const studioSrc = fs.readFileSync(path.join(ROOT, 'src/components/PromoVideoStudio.tsx'), 'utf8');
  assert.match(studioSrc, /id:\s*'higgsfield',\s*label:\s*`Higgsfield \(\$\{PROMO_HIGGSFIELD_PACKS\.length\}\)`/);
  assert.match(studioSrc, /Higgsfield Creative Studio/);
  assert.match(studioSrc, /Higgsfield CLI Prompt &amp; Script Pack/);
  assert.match(studioSrc, /handleSelectHiggsfieldPack/);
  assert.match(studioSrc, /handleCopyHiggsfieldCli/);

  const rendererSrc = fs.readFileSync(path.join(ROOT, 'src/lib/promoSceneRenderer.ts'), 'utf8');
  assert.match(rendererSrc, /isPromoHiggsfieldSceneId\(scene\.id\)/);
  assert.match(rendererSrc, /renderHiggsfieldFrame\(/);
});

test('unanswered outgoing call check-ins detect due calls, auto-resolve on connect, and sanitize delay prefs', () => {
  const nowMs = Date.UTC(2026, 3, 22, 12, 0, 0);
  const min = 60_000;

  // Sanitizer defaults & validation
  const def = sanitizeAlertTypePrefs({});
  assert.equal(def.unansweredOutgoingReminderEnabled, true);
  assert.equal(def.unansweredOutgoingReminderDelayMinutes, 10);

  const custom = sanitizeAlertTypePrefs({
    unansweredOutgoingReminderEnabled: false,
    unansweredOutgoingReminderDelayMinutes: 15,
  });
  assert.equal(custom.unansweredOutgoingReminderEnabled, false);
  assert.equal(custom.unansweredOutgoingReminderDelayMinutes, 15);

  const invalidDelay = sanitizeAlertTypePrefs({
    unansweredOutgoingReminderDelayMinutes: 99 as unknown as 5,
  });
  assert.equal(invalidDelay.unansweredOutgoingReminderDelayMinutes, 10);

  const contacts = {
    '0911223344': {
      key: '0911223344',
      name: 'Selam',
      number: '0911223344',
      tag: 'Family',
      notes: '',
      birthday: null,
      events: [],
      updatedAt: nowMs,
    },
  };

  const calls: CallRecord[] = [
    // Two unanswered attempts to saved contact Selam (14m and 12m ago -> due for 10m delay)
    makeCall({ id: 'uo1', number: '0911223344', name: 'Selam', direction: 'outgoing', duration: 0, timestamp: nowMs - 14 * min }),
    makeCall({ id: 'uo2', number: '+251911223344', name: 'Selam', direction: 'outgoing', duration: 0, timestamp: nowMs - 12 * min }),
    // Unanswered call to Dawit only 4m ago -> not yet due for 10m delay
    makeCall({ id: 'uo3', number: '0922334455', name: 'Dawit', direction: 'outgoing', duration: 0, timestamp: nowMs - 4 * min }),
    // Unanswered call to Hanna 20m ago, followed by a connected incoming call 5m ago -> resolved
    makeCall({ id: 'uo4', number: '0933445566', name: 'Hanna', direction: 'outgoing', duration: 0, timestamp: nowMs - 20 * min }),
    makeCall({ id: 'uo5', number: '0933445566', name: 'Hanna', direction: 'incoming', duration: 42, timestamp: nowMs - 5 * min }),
    // Unsaved number unanswered 18m ago -> due unless onlySavedContacts=true
    makeCall({ id: 'uo6', number: '0944556677', direction: 'outgoing', duration: 0, timestamp: nowMs - 18 * min }),
  ];

  const dueAll = findUnansweredOutgoingCalls(calls, {
    now: new Date(nowMs),
    delayMinutes: 10,
    contacts,
    favorites: new Set(['0911223344']),
    onlyDue: true,
  });
  assert.equal(dueAll.length, 2);
  // VIP Selam sorted first with 2 coalesced attempts
  assert.equal(dueAll[0].contactKey, '0911223344');
  assert.equal(dueAll[0].attemptCount, 2);
  assert.deepEqual(dueAll[0].attemptIds.sort(), ['uo1', 'uo2']);
  assert.equal(dueAll[0].isDue, true);
  assert.equal(dueAll[1].contactKey, '0944556677');

  // onlySavedContacts filters out unsaved 0944556677
  const dueSavedOnly = findUnansweredOutgoingCalls(calls, {
    now: new Date(nowMs),
    delayMinutes: 10,
    contacts,
    onlySavedContacts: true,
    onlyDue: true,
  });
  assert.equal(dueSavedOnly.length, 1);
  assert.equal(dueSavedOnly[0].contactKey, '0911223344');

  // Dismissing both attempt IDs clears Selam
  const afterDismiss = findUnansweredOutgoingCalls(calls, {
    now: new Date(nowMs),
    delayMinutes: 10,
    contacts,
    dismissedIds: new Set(['uo1', 'uo2']),
    onlySavedContacts: true,
    onlyDue: true,
  });
  assert.equal(afterDismiss.length, 0);

  // Verify native Android alarm engine & notification helper wire outgoing unanswered check-ins
  const engineKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/calllog/CallLogSyncEngine.kt'),
    'utf8',
  );
  assert.match(engineKt, /TYPE_OUTGOING_UNANSWERED/);
  const notifKt = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/calllog/NotificationHelper.kt'),
    'utf8',
  );
  assert.match(notifKt, /Check on /);
  assert.match(notifKt, /Call again/);
});

test('time-based contact milestones unlock 15 min, 30 min, 1 hr, 2 hrs, 3 hrs, and 3+ hrs Special Recognition', () => {
  assert.deepEqual(
    CONTACT_BADGE_DEFINITIONS.map((b) => b.shortLabel),
    ['15 min', '30 min', '1 hr', '2 hrs', '3 hrs', '3+ hrs'],
  );

  const base = Date.UTC(2026, 3, 1, 9, 0, 0);
  const calls: CallRecord[] = [
    // Contact A: 40 min total (2400s) -> unlocks 15 min & 30 min, next is 1 hr
    makeCall({ id: 'tm1', number: '0911000222', name: 'Meron', direction: 'outgoing', duration: 900, timestamp: base }),
    makeCall({ id: 'tm2', number: '0911000222', name: 'Meron', direction: 'incoming', duration: 1500, timestamp: base + 86_400_000 }),
    // Contact B: 3 hrs + 20 min total (12000s) -> unlocks all 6 including 3+ hrs Special Recognition
    makeCall({ id: 'tm3', number: '0922000333', name: 'Yonas', direction: 'outgoing', duration: 5400, timestamp: base }),
    makeCall({ id: 'tm4', number: '0922000333', name: 'Yonas', direction: 'incoming', duration: 6600, timestamp: base + 86_400_000 }),
  ];

  const statuses = computeContactStatuses(calls, {}, 15, base + 2 * 86_400_000);
  const meron = statuses['0911000222'];
  const yonas = statuses['0922000333'];

  assert.ok(meron);
  assert.equal(meron.totalTalkSeconds, 2400);
  assert.equal(meron.longestCallSeconds, 1500);
  assert.equal(meron.earnedBadgesCount, 2);
  assert.equal(meron.currentTierLabel, '30 min');
  assert.equal(meron.hasSpecialRecognition, false);
  assert.equal(meron.nextMilestoneLabel, '1 hr');
  assert.equal(meron.secondsToNextMilestone, 1200);

  assert.ok(yonas);
  assert.equal(yonas.totalTalkSeconds, 12000);
  assert.equal(yonas.longestCallSeconds, 6600);
  assert.equal(yonas.earnedBadgesCount, 6);
  assert.equal(yonas.currentTierLabel, '3+ hrs');
  assert.equal(yonas.hasSpecialRecognition, true);
  assert.equal(yonas.nextMilestoneLabel, null);
  assert.equal(yonas.secondsToNextMilestone, 0);

  const reconciled = reconcileContactMilestones(statuses, [], [], base + 2 * 86_400_000);
  const yonasSpecial = reconciled.milestones.find(
    (m) => m.contactKey === '0922000333' && m.badgeId === 'contact_3h_plus',
  );
  assert.ok(yonasSpecial);
  assert.equal(yonasSpecial.isSpecialRecognition, true);
  assert.equal(yonasSpecial.shortLabel, '3+ hrs');
});

test('per-contact day streaks unlock 3d, 5d, 1 week, 2 weeks, 1 month, and 1+ month Special with encouragement nudges', () => {
  assert.deepEqual(
    CONTACT_DAY_BADGE_DEFINITIONS.map((b) => b.shortLabel),
    ['3 days', '5 days', '1 week', '2 weeks', '1 month', '1+ month'],
  );

  // Sanitizer default and explicit disable for streakEncouragementEnabled
  assert.equal(sanitizeAlertTypePrefs({}).streakEncouragementEnabled, true);
  assert.equal(
    sanitizeAlertTypePrefs({ streakEncouragementEnabled: false }).streakEncouragementEnabled,
    false,
  );

  const dayMs = 86_400_000;
  // Use 09:00 UTC (12:00 EAT) so every day maps cleanly to consecutive EAT calendar days
  const todayNoonUtc = Date.UTC(2026, 4, 20, 9, 0, 0);

  const calls: CallRecord[] = [];
  // Contact A (Abebe): 32 consecutive days ending yesterday (today not called yet -> at risk today + 1+ month Special)
  for (let offset = 32; offset >= 1; offset -= 1) {
    calls.push(
      makeCall({
        id: `day-abebe-${offset}`,
        number: '0911555111',
        name: 'Abebe',
        direction: offset % 2 === 0 ? 'outgoing' : 'incoming',
        duration: 120,
        timestamp: todayNoonUtc - offset * dayMs,
      }),
    );
  }
  // Contact B (Hanna): 5 consecutive days ending today -> unlocks 3d & 5d, called today (not at risk)
  for (let offset = 4; offset >= 0; offset -= 1) {
    calls.push(
      makeCall({
        id: `day-hanna-${offset}`,
        number: '0922666222',
        name: 'Hanna',
        direction: 'outgoing',
        duration: 60,
        timestamp: todayNoonUtc - offset * dayMs,
      }),
    );
  }

  const statuses = computeContactStatuses(calls, {}, 15, todayNoonUtc);
  const abebe = statuses['0911555111'];
  const hanna = statuses['0922666222'];

  assert.ok(abebe);
  assert.equal(abebe.currentStreak, 32);
  assert.equal(abebe.longestStreak, 32);
  assert.equal(abebe.earnedDayBadgesCount, 6);
  assert.equal(abebe.currentDayTierLabel, '1+ month');
  assert.equal(abebe.hasDaySpecialRecognition, true);
  assert.equal(abebe.calledToday, false);
  assert.equal(abebe.streakAtRiskToday, true);
  assert.ok(abebe.streakEncouragementText);
  assert.match(abebe.streakEncouragementText!, /32-day|1\+ month|keep/i);

  assert.ok(hanna);
  assert.equal(hanna.currentStreak, 5);
  assert.equal(hanna.earnedDayBadgesCount, 2);
  assert.equal(hanna.currentDayTierLabel, '5 days');
  assert.equal(hanna.hasDaySpecialRecognition, false);
  assert.equal(hanna.nextDayMilestoneDays, 7);
  assert.equal(hanna.nextDayMilestoneLabel, '1 week');
  assert.equal(hanna.daysUntilNextDayMilestone, 2);
  assert.equal(hanna.calledToday, true);
  assert.equal(hanna.streakAtRiskToday, false);
  assert.ok(hanna.streakEncouragementText);

  // Reconcile emits both day streak milestones (:day:) and talk time milestones (:time:)
  const reconciled = reconcileContactMilestones(statuses, [], [], todayNoonUtc);
  const abebeDaySpecial = reconciled.milestones.find(
    (m) => m.contactKey === '0911555111' && m.badgeId === 'contact_day_31_plus',
  );
  assert.ok(abebeDaySpecial);
  assert.equal(abebeDaySpecial.milestoneKind, 'days');
  assert.equal(abebeDaySpecial.isSpecialRecognition, true);
  assert.equal(abebeDaySpecial.shortLabel, '1+ month');

  // Abebe also had 32 * 2 min = 64 min talk time -> unlocks 1 hr talk milestone alongside day streaks
  const abebeTalk1h = reconciled.milestones.find(
    (m) => m.contactKey === '0911555111' && m.badgeId === 'contact_1h',
  );
  assert.ok(abebeTalk1h);
  assert.equal(abebeTalk1h.milestoneKind, 'talk_time');
});

test('NotificationPopToast uses Option A (compact-inline) as the live default with swipe-up dismiss', () => {
  const toastSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/NotificationPopToast.tsx'),
    'utf8',
  );
  assert.match(toastSrc, /export const DEFAULT_POP_TOAST_STYLE: PopToastStyle = 'compact-inline';/);
  assert.match(toastSrc, /item\?\.toastStyle \?\? DEFAULT_POP_TOAST_STYLE/);
  assert.match(toastSrc, /info\.offset\.y < -28/);

  const labSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/AdminPopToastStyleLab.tsx'),
    'utf8',
  );
  assert.match(labSrc, /tag: 'Active Default · ~64px'/);
});

test('promo video scenes use only synthetic Ethiopian sample contacts and support new features + real screen across all 5 video modes', () => {
  const rendererSrc = fs.readFileSync(path.join(ROOT, 'src/lib/promoSceneRenderer.ts'), 'utf8');
  const explainerSrc = fs.readFileSync(path.join(ROOT, 'src/lib/promoExplainerRenderer.ts'), 'utf8');
  const shotCraftSrc = fs.readFileSync(path.join(ROOT, 'src/lib/promoShotCraftRenderer.ts'), 'utf8');
  const higgsfieldSrc = fs.readFileSync(path.join(ROOT, 'src/lib/promoHiggsfieldRenderer.ts'), 'utf8');
  const storySrc = fs.readFileSync(path.join(ROOT, 'src/lib/promoStoryRenderer.ts'), 'utf8');

  const combined = [rendererSrc, explainerSrc, shotCraftSrc, higgsfieldSrc, storySrc].join('\n');
  for (const leaked of [
    'Tesfish',
    'Abdi Tariku',
    'Abdu Insta',
    'Gofere Sport',
    'Zembel Promo',
    'Ma Bro',
    '911 234 567',
    '638 1404',
    '376 7447',
    '009-3173',
    '029 5070',
  ]) {
    assert.equal(combined.includes(leaked), false, `Found leaked contact string in promo renderers: ${leaked}`);
  }

  for (const src of [rendererSrc, explainerSrc, shotCraftSrc, higgsfieldSrc]) {
    assert.match(src, /Dawit Bekele/);
    assert.match(src, /42m 10s/);
    assert.match(src, /8294/);
    assert.match(src, /Selamawit/);
    assert.match(src, /realScreenMedia/);
    assert.match(src, /realScreenMaskPrivacy/);
  }
  assert.match(explainerSrc, /25 calls/);
  assert.match(shotCraftSrc, /Instagram/);
  assert.match(higgsfieldSrc, /8 AM/);

  const studioSrc = fs.readFileSync(path.join(ROOT, 'src/components/PromoVideoStudio.tsx'), 'utf8');
  assert.match(studioSrc, /Top Picks \(26s\)/);
  assert.match(studioSrc, /Real App Screen/);
  assert.match(studioSrc, /realScreenMaskPrivacy/);
  assert.match(studioSrc, /Per-Scene Recording Guide/);
  assert.match(studioSrc, /handleUploadSceneScreenClip/);
  assert.match(studioSrc, /handleCopyRecordingShotList/);
});

test('per-scene screen recording resolver aligns clip times, trims, walkthrough fallback, outros, and copyable shot list', () => {
  const scenes = [
    { id: 'hook', indexLabel: '01', shortTitle: 'Brand Hook', startSec: 0, endSec: 3.5, durationSec: 3.5 },
    { id: 'topCallers', indexLabel: '02', shortTitle: 'Top Callers', startSec: 3.5, endSec: 7.3, durationSec: 3.8 },
    { id: 'missedReminders', indexLabel: '03', shortTitle: 'Callback & Quiet', startSec: 7.3, endSec: 11.3, durationSec: 4.0 },
    { id: 'shotcraft_wordmark_outro', indexLabel: '04', shortTitle: 'Brand Outro', startSec: 11.3, endSec: 14.3, durationSec: 3.0 },
  ];

  assert.equal(isPromoOutroSceneId('hook'), false);
  assert.equal(isPromoOutroSceneId('shotcraft_wordmark_outro'), true);
  assert.equal(isPromoOutroSceneId('hf_ch_payoff'), true);
  assert.equal(isPromoOutroSceneId('exp_def_close'), true);
  assert.equal(computeSceneRecordingTargetSec(3.8), 5);
  assert.equal(formatSceneTimeRange(3.5, 7.3), '0:04–0:07');

  // Trim offset wraps smoothly within [trimStartSec, durationSec]
  assert.ok(Math.abs(computeClipVideoTime(1.5, 10, 2.0) - 3.5) < 0.001);
  assert.ok(Math.abs(computeClipVideoTime(9.0, 10, 2.0) - 3.0) < 0.001);

  const sceneClips = {
    topCallers: { kind: 'video' as const, name: 'talk_time.mp4', durationSec: 6.0, trimStartSec: 1.0 },
  };
  const globalClip = {
    kind: 'video' as const,
    name: 'full_demo.mp4',
    durationSec: 20.0,
    trimStartSec: 2.0,
    enabled: true,
  };

  // Scene 1 disabled from walkthrough -> stays animated (null)
  assert.equal(
    resolveSceneScreenPlayback({
      tSec: 1.2,
      activeScenes: scenes,
      sceneClips,
      globalClip,
      disabledGlobalSceneIds: { hook: true },
    }),
    null,
  );

  // Scene 2 uses dedicated per-scene clip starting from trimStartSec (1.0) + localElapsed (1.5) = 2.5s
  const scene2 = resolveSceneScreenPlayback({
    tSec: 5.0,
    activeScenes: scenes,
    sceneClips,
    globalClip,
  });
  assert.ok(scene2);
  assert.equal(scene2.sourceKey, 'topCallers');
  assert.ok(Math.abs(scene2.targetVideoSec - 2.5) < 0.001);

  // Scene 3 falls back to continuous walkthrough at trimStartSec (2.0) + tSec (8.0) = 10.0s
  const scene3 = resolveSceneScreenPlayback({
    tSec: 8.0,
    activeScenes: scenes,
    sceneClips,
    globalClip,
  });
  assert.ok(scene3);
  assert.equal(scene3.sourceKey, '__global__');
  assert.ok(Math.abs(scene3.targetVideoSec - 10.0) < 0.001);

  // Scene 4 outro never covered by global walkthrough
  assert.equal(
    resolveSceneScreenPlayback({
      tSec: 12.5,
      activeScenes: scenes,
      sceneClips,
      globalClip,
    }),
    null,
  );

  const shotList = buildRecordingShotListText({
    title: 'Daily Calls Promo',
    totalDurationSec: 14.3,
    activeScenes: scenes,
    englishScripts: { hook: 'See every call clearly.', topCallers: '42m 10s with Dawit Bekele.' },
    amharicScripts: { hook: 'ጥሪዎን በግልጽ ይመልከቱ።' },
    sceneClips,
  });
  assert.match(shotList, /01\. Brand Hook — 3\.5s/);
  assert.match(shotList, /Record ~5s/);
  assert.match(shotList, /Loaded: talk_time\.mp4/);
  assert.match(shotList, /Auto QR Outro/);
  assert.match(shotList, /EN: 42m 10s with Dawit Bekele\./);
});

test('native Google Sign-In guards against stale google-services.json project mismatches and APK Telegram login exposes inline Cloud Run URL setup', () => {
  const pluginSrc = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/java/com/callanalyzer/eth/auth/FirebaseAuthenticationPlugin.kt'),
    'utf8',
  );
  assert.match(pluginSrc, /extractOAuthProjectNumber/);
  assert.match(pluginSrc, /gsProject == explicitProject/);

  const ctxSrc = fs.readFileSync(path.join(ROOT, 'src/store/CallsContext.tsx'), 'utf8');
  assert.match(ctxSrc, /Google Sign-In project mismatch/);
  assert.match(ctxSrc, /isStaticOnlyClient\(\) && !getConfiguredApiBaseUrl\(\)/);

  const authFormSrc = fs.readFileSync(path.join(ROOT, 'src/components/AuthForm.tsx'), 'utf8');
  assert.match(authFormSrc, /Set Cloud Run Server URL/);
  assert.match(authFormSrc, /testApiServerHealth/);
  assert.match(authFormSrc, /setConfiguredApiBaseUrl/);

  const serverSrc = fs.readFileSync(path.join(ROOT, 'server.ts'), 'utf8');
  assert.match(serverSrc, /\.\/server\/telegramBot\.ts/);
  const botServerSrc = fs.readFileSync(path.join(ROOT, 'server/telegramBot.ts'), 'utf8');
  assert.match(botServerSrc, /\.\.\/src\/lib\/telegramBotCore\.ts/);
  const botCoreSrc = fs.readFileSync(path.join(ROOT, 'src/lib/telegramBotCore.ts'), 'utf8');
  assert.doesNotMatch(botCoreSrc, /@\/src\//);
});

test('sanitizeExpandedSettingsSections enforces single-open accordion clamping', () => {
  assert.deepEqual(sanitizeExpandedSettingsSections(['appearance', 'security', 'about']), [
    'appearance',
  ]);
  assert.deepEqual(sanitizeExpandedSettingsSections(['invalid', 'backup', 'appearance']), [
    'backup',
  ]);
  assert.deepEqual(sanitizeExpandedSettingsSections([]), []);
  assert.deepEqual(sanitizeExpandedSettingsSections(null), []);
});

test('Compact mobile Settings uses sub-tabs, binary toggle switches, tight pill bars, and is saved to Admin Lab', () => {
  const adminTabSrc = fs.readFileSync(path.join(ROOT, 'src/components/AdminTab.tsx'), 'utf8');
  assert.doesNotMatch(adminTabSrc, /label:\s*'Admin Test'/);
  assert.doesNotMatch(adminTabSrc, /AdminTestLab/);
  assert.match(adminTabSrc, /'compact_settings_lab'/);
  assert.match(adminTabSrc, /<AdminCompactSettingsLab \/>/);

  const labSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/AdminCompactSettingsLab.tsx'),
    'utf8',
  );
  assert.match(labSrc, /375px Mobile/);
  assert.match(labSrc, /<AppearanceCompactPanel \/>/);

  const appearanceSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/AppearanceCompactPanel.tsx'),
    'utf8',
  );
  assert.match(appearanceSrc, /Look &amp; Text/);
  assert.match(appearanceSrc, /Layout &amp; Feedback/);
  assert.match(appearanceSrc, /label="Theme"/);
  assert.match(appearanceSrc, /label="Font Size"/);
  assert.match(appearanceSrc, /label: 'Std'/);
  assert.match(appearanceSrc, /label="Font Family"/);
  assert.match(appearanceSrc, /scrollable/);
  assert.match(appearanceSrc, /CompactToggleSwitch/);
  assert.doesNotMatch(appearanceSrc, /layout="stacked"/);

  const settingsTabSrc = fs.readFileSync(path.join(ROOT, 'src/components/SettingsTab.tsx'), 'utf8');
  assert.match(settingsTabSrc, /<AppearanceCompactPanel \/>/);
  assert.match(settingsTabSrc, /InlineSettingRow/);
  assert.match(settingsTabSrc, /SegmentedPillGroup/);
  assert.match(settingsTabSrc, /CompactToggleSwitch/);
  assert.doesNotMatch(settingsTabSrc, /layout="stacked"/);
  assert.match(settingsTabSrc, /label="Lock Mode"/);
  assert.match(settingsTabSrc, /label="Auto-Lock Timeout"/);
  assert.match(settingsTabSrc, /label="Billing Mode"/);
  assert.doesNotMatch(settingsTabSrc, /label="Alert Delay"/);
  assert.doesNotMatch(settingsTabSrc, /label="Reconnect Goal"/);
  assert.doesNotMatch(settingsTabSrc, /label="Morning Summary Time"/);
  assert.doesNotMatch(settingsTabSrc, /label="Long-Gap Days"/);
  assert.doesNotMatch(settingsTabSrc, /label="Overnight Quiet Hours"/);
  assert.match(settingsTabSrc, /label="Calendar Display"/);
  assert.match(settingsTabSrc, /label="Auto-Backup"/);
  assert.match(settingsTabSrc, /SIMs &amp; Carriers/);
  assert.match(settingsTabSrc, /Rates &amp; Budget/);
  assert.match(settingsTabSrc, /Alert Types \(/);
  assert.match(settingsTabSrc, /Sync &amp; Contacts/);
  assert.match(settingsTabSrc, /Backup &amp; Reset/);
  assert.match(settingsTabSrc, /label="App & Guide"/);
  assert.match(settingsTabSrc, /label="Privacy & Policies"/);
  assert.match(settingsTabSrc, /callanalyzer\.autoBackupFrequency\.v1/);

  const toggleSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/CompactToggleSwitch.tsx'),
    'utf8',
  );
  assert.match(toggleSrc, /role="switch"/);
  assert.match(toggleSrc, /aria-checked=\{checked\}/);

  const inlineRowSrc = fs.readFileSync(path.join(ROOT, 'src/components/InlineSettingRow.tsx'), 'utf8');
  assert.match(inlineRowSrc, /flex items-center justify-between gap-2/);
  assert.match(inlineRowSrc, /py-2\.5/);
  assert.match(inlineRowSrc, /max-w-\[60%\]/);
  assert.match(inlineRowSrc, /infoTooltip/);

  const compactPillsSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/CompactSegmentedPills.tsx'),
    'utf8',
  );
  assert.match(compactPillsSrc, /role="radiogroup"/);
  assert.match(compactPillsSrc, /role="radio"/);
  assert.match(compactPillsSrc, /px-2 py-1/);
  assert.match(compactPillsSrc, /text-\[11px\]/);
  assert.match(compactPillsSrc, /flex-nowrap overflow-x-auto no-scrollbar/);

  const pillGroupSrc = fs.readFileSync(path.join(ROOT, 'src/components/SegmentedPillGroup.tsx'), 'utf8');
  assert.match(pillGroupSrc, /CompactSegmentedPills/);

  const indexCssSrc = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
  assert.match(indexCssSrc, /\[data-font-scale='small'\]\s*\{[\s\S]*?font-size:\s*14\.5px/);
});

test('Streak Milestone Share Card uses synced motion-graphics animations and clean static PNG export lock', () => {
  // Animated counter interpolation
  const parsedFiveDays = parseAnimatedMilestoneLabel('5 days');
  assert.equal(parsedFiveDays.isNumeric, true);
  assert.equal(parsedFiveDays.target, 5);
  assert.equal(formatAnimatedMilestoneCounter(parsedFiveDays, 0), '0 days');
  assert.equal(formatAnimatedMilestoneCounter(parsedFiveDays, 1), '5 days');

  const parsedSpecial = parseAnimatedMilestoneLabel('1+ month');
  assert.equal(formatAnimatedMilestoneCounter(parsedSpecial, 0), '0 month');
  assert.equal(formatAnimatedMilestoneCounter(parsedSpecial, 1), '1+ month');

  // Shared display model parity with static PNG canvas
  const model = buildMilestoneCardDisplayModel({
    milestoneDays: 5,
    milestoneLabel: '5 days',
    milestoneKind: 'days',
    milestoneTitle: '5-Day Streak',
    reachedDate: '2026-10-08',
    pointsAwarded: 25,
    includeName: true,
    contactName: 'Ma Mamy',
    totalDurationSeconds: 2 * 3600 + 46 * 60,
    dateRangeLabel: 'Oct 4 – Oct 8',
  });
  assert.equal(model.appName, 'Call Analyzer - ETH');
  assert.equal(model.headerDateLabel, '2026-10-08 · Meskerem 28, 2019 EC');
  assert.equal(model.medallionMain, '5 days');
  assert.equal(model.medallionSubLabel, 'DAY STREAK');
  assert.equal(model.primaryLabel, 'Ma Mamy');
  assert.equal(model.tagLabel, 'Verified Connection');
  assert.equal(model.stats[0]?.value, '+25 pts');
  assert.equal(model.stats[1]?.value, '5 days');
  assert.equal(model.stats[2]?.value, '2h 46m');

  // CSS keyframes, static-lock class, and prefers-reduced-motion support
  const indexCssSrc = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
  assert.match(indexCssSrc, /@keyframes ca-ms-card-enter/);
  assert.match(indexCssSrc, /420ms cubic-bezier\(0\.16, 1, 0\.3, 1\)/);
  assert.match(indexCssSrc, /@keyframes ca-ms-radar-wave/);
  assert.match(indexCssSrc, /@keyframes ca-ms-ring-draw/);
  assert.match(indexCssSrc, /700ms cubic-bezier\(0\.16, 1, 0\.3, 1\) 150ms forwards/);
  assert.match(indexCssSrc, /@keyframes ca-ms-ring-glow-pulse/);
  assert.match(indexCssSrc, /@keyframes ca-ms-stagger-up/);
  assert.match(indexCssSrc, /\.ca-ms-static/);
  assert.match(indexCssSrc, /@media \(prefers-reduced-motion: reduce\)/);

  // Preview component staggered radar waves (0/120/240ms) and 80ms text/stats sequence
  const previewSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/MilestoneShareCardPreview.tsx'),
    'utf8',
  );
  assert.match(previewSrc, /delayMs:\s*0/);
  assert.match(previewSrc, /delayMs:\s*120/);
  assert.match(previewSrc, /delayMs:\s*240/);
  assert.match(previewSrc, /'260ms'/);
  assert.match(previewSrc, /'340ms'/);
  assert.match(previewSrc, /'420ms'/);
  assert.match(previewSrc, /'500ms'/);
  assert.match(previewSrc, /TOTAL_SETTLE_MS\s*=\s*950/);

  // Modal backdrop blur, force-static capture before export, and Save PNG checkmark feedback
  const modalSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/ContactMilestoneModal.tsx'),
    'utf8',
  );
  assert.match(modalSrc, /backdrop-blur-sm/);
  assert.match(modalSrc, /setForceStaticCard\(true\)/);
  assert.match(modalSrc, /savedFeedback/);
  assert.match(modalSrc, /<span>Saved<\/span>/);
});

test('Unified mobile-first compact UI primitives are standardized across pages, modals, and Admin Lab', () => {
  // 1. Canonical shared primitives exist and implement single-row mobile contracts
  const compactToggleRowSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/CompactToggleRow.tsx'),
    'utf8',
  );
  assert.match(compactToggleRowSrc, /InlineSettingRow/);
  assert.match(compactToggleRowSrc, /CompactToggleSwitch/);

  const accordionGroupSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/SingleOpenAccordionGroup.tsx'),
    'utf8',
  );
  assert.match(accordionGroupSrc, /CollapsibleSection/);
  assert.match(accordionGroupSrc, /defaultOpenId/);

  // 2. Pages & filter bars use CompactSegmentedPills, InlineSettingRow, CompactToggleRow, SingleOpenAccordionGroup
  for (const relPath of [
    'src/components/DateRangePicker.tsx',
    'src/components/CallsTab.tsx',
    'src/components/SavedContactsSection.tsx',
    'src/components/AnalyticsTab.tsx',
    'src/components/UsageTab.tsx',
  ]) {
    const src = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
    assert.match(src, /CompactSegmentedPills/, `${relPath} should use CompactSegmentedPills`);
  }
  assert.match(
    fs.readFileSync(path.join(ROOT, 'src/components/CallsTab.tsx'), 'utf8'),
    /CompactToggleRow/,
  );
  assert.match(
    fs.readFileSync(path.join(ROOT, 'src/components/SavedContactsSection.tsx'), 'utf8'),
    /SingleOpenAccordionGroup/,
  );

  // 3. Modals & drawers use unified compact primitives
  for (const relPath of [
    'src/components/SavedContactFormModal.tsx',
    'src/components/SpecialEventsEditor.tsx',
    'src/components/CallDetailModal.tsx',
    'src/components/ContactDetailModal.tsx',
    'src/components/SimpleScheduleTimePicker.tsx',
    'src/components/RemindersModal.tsx',
  ]) {
    const src = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
    assert.match(src, /CompactSegmentedPills/, `${relPath} should use CompactSegmentedPills`);
  }
  for (const relPath of [
    'src/components/SavedContactFormModal.tsx',
    'src/components/CallDetailModal.tsx',
    'src/components/ContactDetailModal.tsx',
    'src/components/ContactMilestoneModal.tsx',
  ]) {
    const src = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
    assert.match(src, /CompactToggleRow/, `${relPath} should use CompactToggleRow`);
  }

  // 4. Admin Promo & Lab views use unified compact primitives
  for (const relPath of [
    'src/components/AdminCompactSettingsLab.tsx',
    'src/components/AdminPopToastStyleLab.tsx',
    'src/components/AdminTab.tsx',
  ]) {
    const src = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
    assert.match(src, /CompactSegmentedPills/, `${relPath} should use CompactSegmentedPills`);
    assert.match(src, /InlineSettingRow/, `${relPath} should use InlineSettingRow`);
  }
  assert.match(
    fs.readFileSync(path.join(ROOT, 'src/components/AdminPopToastStyleLab.tsx'), 'utf8'),
    /SingleOpenAccordionGroup/,
  );
  assert.match(
    fs.readFileSync(path.join(ROOT, 'src/components/AdminTab.tsx'), 'utf8'),
    /SingleOpenAccordionGroup/,
  );
});

test('Single-open accordions, tap-outside-to-collapse, and 60fps CSS transitions are enforced app-wide', () => {
  // 1. Reusable click-outside hook handles pointerdown and ignores portaled menus/dialogs
  const hookSrc = fs.readFileSync(path.join(ROOT, 'src/lib/useOutsideCollapse.ts'), 'utf8');
  assert.match(hookSrc, /export function useOutsideCollapse/);
  assert.match(hookSrc, /addEventListener\('pointerdown'/);
  assert.match(hookSrc, /data-ca-portal-menu="true"/);

  // 2. Smooth 60fps CSS transitions & tactile press scale with reduced-motion fallbacks
  const cssSrc = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
  assert.match(cssSrc, /\.ca-accordion-grid/);
  assert.match(cssSrc, /grid-template-rows:\s*0fr/);
  assert.match(cssSrc, /220ms cubic-bezier\(0\.22, 1, 0\.36, 1\)/);
  assert.match(cssSrc, /\.ca-view-enter/);
  assert.match(cssSrc, /ca-view-enter 150ms ease-out backwards/);
  assert.match(cssSrc, /scale:\s*0\.97/);
  assert.match(cssSrc, /prefers-reduced-motion:\s*reduce/);

  // 3. CollapsibleSection & SingleOpenAccordionGroup use smooth grid transitions & click-outside collapse
  const collapsibleSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/CollapsibleSection.tsx'),
    'utf8',
  );
  assert.match(collapsibleSrc, /ca-accordion-grid/);
  assert.match(collapsibleSrc, /useOutsideCollapse/);

  const accordionGroupSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/SingleOpenAccordionGroup.tsx'),
    'utf8',
  );
  assert.match(accordionGroupSrc, /useOutsideCollapse/);
  assert.match(accordionGroupSrc, /defaultOpenId\s*=\s*null/);

  // 4. Usage -> Contacts directory is collapsed by default inside SingleOpenAccordionGroup
  const contactsSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/SavedContactsSection.tsx'),
    'utf8',
  );
  assert.match(contactsSrc, /id:\s*'directory'/);
  assert.match(contactsSrc, /title:\s*'Saved contacts directory'/);
  assert.match(contactsSrc, /directorySummary/);
  assert.match(contactsSrc, /useState<\s*'directory'\s*\|\s*'duplicates'\s*\|\s*'merge'\s*\|\s*'unsaved'\s*\|\s*null\s*>\(null\)/);

  // 5. Calls Filter panel starts collapsed, uses smooth grid transition, outside-tap collapse & summary badge
  const callsSrc = fs.readFileSync(path.join(ROOT, 'src/components/CallsTab.tsx'), 'utf8');
  assert.match(callsSrc, /useOutsideCollapse/);
  assert.match(callsSrc, /id="calls-filter-drawer"/);
  assert.match(callsSrc, /ca-accordion-grid/);
  assert.match(callsSrc, /useState\(false\)/);

  // 6. Main tab panels & sub-tab panels apply fast ca-view-enter transitions
  const appSrc = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf8');
  assert.match(appSrc, /block ca-view-enter/);
  const categoryTabsSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/CategoryTabs.tsx'),
    'utf8',
  );
  assert.match(categoryTabsSrc, /ca-view-enter/);

  // 7. Settings, Analytics, Usage, and Admin accordions default collapsed with outside-tap collapse
  for (const relPath of [
    'src/components/SettingsTab.tsx',
    'src/components/AnalyticsTab.tsx',
    'src/components/UsageTab.tsx',
    'src/components/AdminTab.tsx',
  ]) {
    const src = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
    assert.match(src, /useOutsideCollapse/, `${relPath} should wire useOutsideCollapse`);
  }
  const adminSrc = fs.readFileSync(path.join(ROOT, 'src/components/AdminTab.tsx'), 'utf8');
  assert.doesNotMatch(adminSrc, /useState<[\s\S]*?>\('compact_settings_lab'\)/);
  assert.doesNotMatch(adminSrc, /useState<[\s\S]*?>\('list'\)/);
  const toastLabSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/AdminPopToastStyleLab.tsx'),
    'utf8',
  );
  assert.match(toastLabSrc, /defaultOpenId=\{null\}/);
});

test('Calls Header Layout Lab provides 4 interactive options inside Promo & Lab without modifying live Calls page', () => {
  const labSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/AdminCallsHeaderLab.tsx'),
    'utf8',
  );
  assert.match(labSrc, /SingleOpenAccordionGroup/);
  assert.match(labSrc, /defaultOpenId="opt1"/);
  assert.match(labSrc, /Option 1: Single Unified Action Bar/);
  assert.match(labSrc, /Option 2: Title Bar \+ Embedded Search Input/);
  assert.match(labSrc, /Option 3: Compact Header \+ Instant One-Tap Filter Strip/);
  assert.match(labSrc, /Option 4: Unified Card-Header Strip/);
  assert.match(labSrc, /Use This Layout/);
  assert.match(labSrc, /ca-accordion-grid/);
  assert.match(labSrc, /liveCallCount > 0 \? liveCallCount : 2204/);

  const adminSrc = fs.readFileSync(path.join(ROOT, 'src/components/AdminTab.tsx'), 'utf8');
  assert.match(adminSrc, /AdminCallsHeaderLab/);
  assert.match(adminSrc, /title:\s*'Calls Header Layout Lab'/);
  assert.match(adminSrc, /id:\s*'calls_header_lab'/);

  // Compact K formatting & live Option 4 Unified Card-Header Strip on CallsTab
  assert.match(labSrc, /formatCompactCount\(callCount\)/);
  const callsSrc = fs.readFileSync(path.join(ROOT, 'src/components/CallsTab.tsx'), 'utf8');
  assert.match(callsSrc, /onClick=.openScheduler. aria-label=/);
  assert.match(callsSrc, /formatCompactCount\(activeCategoryOption\.count\)/);
});

test('formatCompactCount formats thousands cleanly as K badges (2204 -> 2.2K)', async () => {
  const { formatCompactCount } = await import('../src/lib/format');
  assert.equal(formatCompactCount(0), '0');
  assert.equal(formatCompactCount(999), '999');
  assert.equal(formatCompactCount(1000), '1K');
  assert.equal(formatCompactCount(2204), '2.2K');
  assert.equal(formatCompactCount(15400), '15.4K');
  assert.equal(formatCompactCount(125000), '125K');
  assert.equal(formatCompactCount(1250000), '1.3M');
});



