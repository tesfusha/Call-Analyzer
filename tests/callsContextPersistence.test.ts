// Characterization tests for the calls store's persistence helpers, written in
// Phase 0 of docs/CALLS_CONTEXT_SPLIT_PLAN.md against src/store/CallsContext.tsx
// and pointed at src/store/persistence/ in Phase 1, when that code moved there.
//
// They pin down how user data is loaded, cleaned, merged and cleared, so the
// CallsContext split can prove it changed none of it. If one of these fails
// after a refactor, the refactor changed behaviour.
import { freshUid } from './helpers/browserStorageShim';

import test from 'node:test';
import assert from 'node:assert/strict';

import firebaseConfig from '@/firebase-applet-config.json';
import * as authHelpers from '@/src/store/persistence/authHelpers';
import * as deviceStorage from '@/src/store/persistence/deviceStorage';
import * as scopedSnapshot from '@/src/store/persistence/scopedSnapshot';
import * as sessionCache from '@/src/store/persistence/sessionCache';
import * as storageKeys from '@/src/store/persistence/storageKeys';
import * as workspaceMerge from '@/src/store/persistence/workspaceMerge';
import { idbGetAllScopedForUser, idbSetScoped, idbSetScopedBatch } from '@/src/lib/idbStorage';
import { buildVersionedBackupJson } from '@/src/lib/export';
import { buildCallDedupKey, parseBackupImport } from '@/src/lib/import';
import type { CallRecord, ContactProfile, ScheduledCall } from '@/src/types/call';

const PROJECT_ID = (firebaseConfig.projectId ?? '').trim();

const T = {
  ...authHelpers,
  ...deviceStorage,
  ...scopedSnapshot,
  ...sessionCache,
  ...workspaceMerge,
  userStorageKey: storageKeys.userStorageKey,
  keys: storageKeys,
};

function makeCall(overrides: Partial<CallRecord> = {}): CallRecord {
  return {
    id: 'call-1',
    number: '+251911223344',
    name: 'Selam',
    direction: 'incoming',
    sim: 'SIM 1',
    timestamp: Date.UTC(2026, 5, 1, 9, 0, 0),
    duration: 60,
    note: null,
    tag: null,
    ...overrides,
  };
}

function makeContact(overrides: Partial<ContactProfile> = {}): ContactProfile {
  return {
    key: '0911223344',
    number: '+251911223344',
    name: 'Selam',
    tag: 'Friends',
    birthday: null,
    events: [],
    notes: '',
    updatedAt: 1_700_000_000_000,
    ...overrides,
  };
}

function makeScheduled(overrides: Partial<ScheduledCall> = {}): ScheduledCall {
  return {
    id: 'sched-1',
    number: '+251911223344',
    name: 'Selam',
    scheduledFor: Date.UTC(2026, 5, 2, 9, 0, 0),
    note: null,
    status: 'pending',
    createdAt: Date.UTC(2026, 5, 1, 9, 0, 0),
    ...overrides,
  };
}

function resetLocalStorage(): void {
  localStorage.clear();
}

// ---------------------------------------------------------------------------
// Small pure helpers
// ---------------------------------------------------------------------------

test('sanitizeAutoLockMinutes keeps 0/1/5/15 and falls back to 5 for anything else', () => {
  for (const ok of [0, 1, 5, 15] as const) {
    assert.equal(T.sanitizeAutoLockMinutes(ok), ok);
  }
  for (const bad of [2, 30, -1, '5', null, undefined, NaN, {}]) {
    assert.equal(T.sanitizeAutoLockMinutes(bad), 5);
  }
});

test('userStorageKey builds the legacy per-user localStorage key', () => {
  assert.equal(T.userStorageKey('abc', 'calls'), 'callanalyzer.u.abc.calls');
  assert.equal(T.userStorageKey('tg:42', 'pinHash'), 'callanalyzer.u.tg:42.pinHash');
});

test('detectAuthProvider reports google only when a google.com provider is linked', () => {
  const user = (ids: string[]) =>
    ({ providerData: ids.map((providerId) => ({ providerId })) }) as unknown as Parameters<
      typeof T.detectAuthProvider
    >[0];
  assert.equal(T.detectAuthProvider(user(['google.com'])), 'google');
  assert.equal(T.detectAuthProvider(user(['password', 'google.com'])), 'google');
  assert.equal(T.detectAuthProvider(user(['password'])), 'password');
  assert.equal(T.detectAuthProvider(user([])), 'password');
});

test('mapFirebaseAuthError maps known codes and falls back otherwise', () => {
  const cases: Array<[string, RegExp]> = [
    ['auth/email-already-in-use', /already exists/],
    ['auth/invalid-email', /valid email/],
    ['auth/weak-password', /at least 6 characters/],
    ['auth/invalid-credential', /Incorrect email or password/],
    ['auth/wrong-password', /Incorrect email or password/],
    ['auth/user-not-found', /Incorrect email or password/],
    ['auth/operation-not-allowed', /not enabled/],
    ['auth/too-many-requests', /Too many attempts/],
    ['auth/user-disabled', /disabled/],
    // Not running inside Capacitor here, so the web wording applies.
    ['auth/network-request-failed', /^Network error\. Check your connection/],
  ];
  for (const [code, pattern] of cases) {
    assert.match(T.mapFirebaseAuthError({ code }, 'fallback'), pattern, code);
  }
  assert.equal(T.mapFirebaseAuthError({ code: 'auth/something-new' }, 'fallback'), 'fallback');
  assert.equal(T.mapFirebaseAuthError(new Error('boom'), 'fallback'), 'fallback');
  assert.equal(T.mapFirebaseAuthError(null, 'fallback'), 'fallback');
});

// ---------------------------------------------------------------------------
// Device-level localStorage helpers
// ---------------------------------------------------------------------------

test('applyOneTimeDefaultsMigration applies the v109 defaults once, then never again', () => {
  resetLocalStorage();
  const k = T.keys;
  T.applyOneTimeDefaultsMigration();
  assert.equal(localStorage.getItem(k.FONT_SCALE_KEY), 'large');
  assert.equal(localStorage.getItem(k.FONT_FAMILY_KEY), 'outfit');
  assert.equal(localStorage.getItem(k.DATE_HEADER_STYLE_KEY), 'calls-strip');
  assert.equal(localStorage.getItem(k.QUICK_ACTIONS_STYLE_KEY), 'speed-dial');
  assert.equal(localStorage.getItem('callanalyzer.ui_sounds.v1'), '0');
  assert.equal(localStorage.getItem(k.DEFAULTS_MIGRATION_V109_KEY), '1');

  // The user changes a setting; running the migration again must not undo it.
  localStorage.setItem(k.FONT_SCALE_KEY, 'small');
  T.applyOneTimeDefaultsMigration();
  assert.equal(localStorage.getItem(k.FONT_SCALE_KEY), 'small');
});

test('writeSessionHintStorage sets the hint when signed in and removes it when signed out', () => {
  resetLocalStorage();
  T.writeSessionHintStorage(true);
  assert.equal(localStorage.getItem(T.keys.SESSION_HINT_KEY), '1');
  T.writeSessionHintStorage(false);
  assert.equal(localStorage.getItem(T.keys.SESSION_HINT_KEY), null);
});

// ---------------------------------------------------------------------------
// Cached session + Firebase project uid migration
// ---------------------------------------------------------------------------

function sessionMeta(overrides: Record<string, unknown> = {}) {
  return {
    uid: 'uid-1',
    displayName: 'Selam',
    email: 'Selam@Example.com',
    photoURL: null,
    emailVerified: true,
    providerId: 'google',
    projectId: PROJECT_ID,
    telegramId: null,
    telegramUsername: null,
    telegramSessionToken: null,
    ...overrides,
  } as Parameters<typeof T.writeCachedSessionMeta>[0];
}

test('cached session round-trips for a verified session from the current project', () => {
  resetLocalStorage();
  T.writeCachedSessionMeta(sessionMeta());
  const read = T.readCachedSessionMeta();
  assert.ok(read);
  assert.equal(read.uid, 'uid-1');
  assert.equal(read.providerId, 'google');
  assert.equal(read.projectId, PROJECT_ID);
  assert.equal(read.emailVerified, true);
});

test('writeCachedSessionMeta removes the cache for null, unverified or uid-less sessions', () => {
  for (const meta of [null, sessionMeta({ emailVerified: false }), sessionMeta({ uid: '' })]) {
    resetLocalStorage();
    T.writeCachedSessionMeta(sessionMeta());
    T.writeCachedSessionMeta(meta);
    assert.equal(localStorage.getItem(T.keys.CACHED_SESSION_KEY), null);
  }
});

test('readCachedSessionMeta rejects malformed or unverified entries', () => {
  for (const raw of ['not json', '{}', JSON.stringify({ uid: '  ', emailVerified: true }), JSON.stringify({ uid: 'u', emailVerified: false })]) {
    resetLocalStorage();
    localStorage.setItem(T.keys.CACHED_SESSION_KEY, raw);
    assert.equal(T.readCachedSessionMeta(), null, raw);
  }
});

test('readCachedSessionMeta normalizes unknown providers and bad telegram fields to null', () => {
  resetLocalStorage();
  localStorage.setItem(
    T.keys.CACHED_SESSION_KEY,
    JSON.stringify({ ...sessionMeta(), uid: '  uid-2  ', providerId: 'facebook', telegramId: 'x' }),
  );
  const read = T.readCachedSessionMeta();
  assert.ok(read);
  assert.equal(read.uid, 'uid-2');
  assert.equal(read.providerId, null);
  assert.equal(read.telegramId, null);
});

test('a session from an old Firebase project is dropped and its uid kept for migration', () => {
  resetLocalStorage();
  T.writeCachedSessionMeta(sessionMeta({ uid: 'old-uid', projectId: 'old-project' }));
  assert.equal(T.readCachedSessionMeta(), null);
  assert.equal(localStorage.getItem(T.keys.CACHED_SESSION_KEY), null);

  // Emails are matched case-insensitively.
  const rec = T.peekLegacyUidForEmail('selam@example.com', 'new-uid');
  assert.ok(rec);
  assert.equal(rec.oldUid, 'old-uid');
  assert.equal(rec.fromProjectId, 'old-project');
  // The same uid is not a migration.
  assert.equal(T.peekLegacyUidForEmail('selam@example.com', 'old-uid'), null);

  T.clearLegacyUidForEmail('SELAM@example.com');
  assert.equal(T.peekLegacyUidForEmail('selam@example.com', 'new-uid'), null);
});

test('a telegram session is kept even when its project id differs', () => {
  resetLocalStorage();
  T.writeCachedSessionMeta(
    sessionMeta({ uid: 'tg:42', providerId: 'telegram', projectId: 'other', telegramId: 42 }),
  );
  const read = T.readCachedSessionMeta();
  assert.ok(read);
  assert.equal(read.uid, 'tg:42');
  assert.equal(read.telegramId, 42);
});

test('legacy uid capture ignores telegram uids and blank emails, and keeps the 10 newest', () => {
  resetLocalStorage();
  T.captureLegacyUidForEmail('a@example.com', 'tg:1', 'p');
  T.captureLegacyUidForEmail('', 'uid-x', 'p');
  T.captureLegacyUidForEmail('b@example.com', '   ', 'p');
  assert.equal(localStorage.getItem(T.keys.PROJECT_UID_MIGRATION_KEY), null);

  T.captureLegacyUidForEmail('c@example.com', 'uid-c', '');
  assert.equal(T.peekLegacyUidForEmail('c@example.com', 'new')?.fromProjectId, 'legacy');

  // Write 12 entries with increasing timestamps; only the newest 10 survive.
  resetLocalStorage();
  const realNow = Date.now;
  try {
    for (let i = 0; i < 12; i += 1) {
      Date.now = () => 1_000 + i;
      T.captureLegacyUidForEmail(`user${i}@example.com`, `uid-${i}`, 'p');
    }
  } finally {
    Date.now = realNow;
  }
  const stored = JSON.parse(localStorage.getItem(T.keys.PROJECT_UID_MIGRATION_KEY) ?? '{}');
  assert.equal(Object.keys(stored).length, 10);
  assert.equal(T.peekLegacyUidForEmail('user0@example.com', 'n'), null);
  assert.equal(T.peekLegacyUidForEmail('user1@example.com', 'n'), null);
  assert.equal(T.peekLegacyUidForEmail('user11@example.com', 'n')?.oldUid, 'uid-11');
});

// ---------------------------------------------------------------------------
// Snapshot: defaults and hydration
// ---------------------------------------------------------------------------

test('createEmptySnapshot returns fresh objects each time', () => {
  const a = T.createEmptySnapshot();
  const b = T.createEmptySnapshot();
  assert.deepEqual(a, b);
  a.tariffs.sim1RatePerMin = 999;
  a.calls.push(makeCall());
  a.expandedSettingsSections.push('appearance' as (typeof a.expandedSettingsSections)[number]);
  assert.notEqual(b.tariffs.sim1RatePerMin, 999);
  assert.equal(b.calls.length, 0);
  assert.notEqual(a.expandedSettingsSections, b.expandedSettingsSections);
  assert.equal(b.expandedSettingsSections.length, 0);
});

test('createEmptySnapshot has the documented defaults', () => {
  const s = T.createEmptySnapshot();
  assert.equal(s.autoLockMinutes, 5);
  assert.equal(s.notificationsEnabled, true);
  assert.equal(s.includeHiddenCallNumbers, true);
  assert.equal(s.callLogSyncEnabled, false);
  assert.equal(s.pinHash, '');
  assert.equal(s.userPhone, null);
  assert.equal(s.linkedTelegram, null);
  assert.deepEqual(s.calls, []);
  assert.deepEqual(s.contacts, {});
});

test('readScopedUserStateAsync for a brand-new user equals the empty snapshot', async () => {
  resetLocalStorage();
  const { snapshot, pendingReg } = await T.readScopedUserStateAsync(freshUid());
  assert.deepEqual(snapshot, T.createEmptySnapshot());
  assert.equal(pendingReg, null);
});

test('readScopedUserStateAsync returns stored data unchanged when it is already valid', async () => {
  resetLocalStorage();
  const uid = freshUid();
  const calls = [makeCall(), makeCall({ id: 'call-2', timestamp: Date.UTC(2026, 5, 3), direction: 'outgoing' })];
  const contacts = { '0911223344': makeContact() };
  await idbSetScopedBatch(uid, [
    { key: 'calls', value: calls },
    { key: 'contacts', value: contacts },
    { key: 'favorites', value: ['0911223344'] },
    { key: 'profile', value: 'Abebe' },
    { key: 'pinHash', value: 'hash-123' },
    { key: 'autoLockMinutes', value: 15 },
  ]);
  const before = await idbGetAllScopedForUser(uid);

  const { snapshot } = await T.readScopedUserStateAsync(uid);
  assert.deepEqual(snapshot.calls, calls);
  assert.deepEqual(snapshot.contacts, contacts);
  assert.deepEqual(snapshot.favoritesArray, ['0911223344']);
  assert.equal(snapshot.profileName, 'Abebe');
  assert.equal(snapshot.pinHash, 'hash-123');
  assert.equal(snapshot.autoLockMinutes, 15);

  // Reading must not rewrite valid stored data.
  assert.deepEqual(await idbGetAllScopedForUser(uid), before);
});

test('readScopedUserStateAsync sanitizes corrupt stored values instead of crashing', async () => {
  resetLocalStorage();
  const uid = freshUid();
  const readKeys = ['a', 'a', '', '  ', 'b', 7, null, ...Array.from({ length: 700 }, (_, i) => `k${i}`)];
  await idbSetScopedBatch(uid, [
    { key: 'calls', value: 'not-an-array' },
    { key: 'scheduledCalls', value: { nope: true } },
    { key: 'dismissedMissed', value: 'x' },
    { key: 'mutedAlerts', value: 42 },
    { key: 'autoLockMinutes', value: 7 },
    { key: 'alertSnoozedDate', value: '22/12/2026' },
    { key: 'readAlertKeys', value: readKeys },
    { key: 'profile', value: 123 },
    { key: 'userBio', value: { bad: 1 } },
    { key: 'profileUpdatedAt', value: -5 },
    { key: 'pinHash', value: 99 },
    { key: 'includeHiddenCallNumbers', value: false },
    { key: 'notifications', value: 0 },
    { key: 'linkedTelegram', value: { telegramId: -1 } },
    { key: 'pendingRegistration', value: { phone: 5 } },
  ]);

  const { snapshot, pendingReg } = await T.readScopedUserStateAsync(uid);
  assert.deepEqual(snapshot.calls, []);
  assert.deepEqual(snapshot.scheduledCalls, []);
  assert.deepEqual(snapshot.dismissedMissedArray, []);
  assert.deepEqual(snapshot.mutedAlertKeys, []);
  assert.equal(snapshot.autoLockMinutes, 5);
  assert.equal(snapshot.alertSnoozedDate, null);
  assert.equal(snapshot.readAlertKeys.length, 600);
  assert.deepEqual(snapshot.readAlertKeys.slice(0, 3), ['a', 'b', 'k0']);
  assert.equal(snapshot.profileName, '');
  assert.equal(snapshot.userBio, '');
  assert.equal(snapshot.profileUpdatedAt, 0);
  assert.equal(snapshot.pinHash, '');
  assert.equal(snapshot.includeHiddenCallNumbers, false);
  assert.equal(snapshot.notificationsEnabled, false);
  assert.equal(snapshot.linkedTelegram, null);
  assert.equal(pendingReg, null);
});

test('readScopedUserStateAsync normalizes profile phone/photo and linked Telegram', async () => {
  resetLocalStorage();
  const sentinel = T.keys.PHOTO_CLEARED_SENTINEL;

  const cleared = freshUid();
  await idbSetScopedBatch(cleared, [
    { key: 'userPhone', value: sentinel },
    { key: 'photoUrl', value: sentinel },
  ]);
  const a = (await T.readScopedUserStateAsync(cleared)).snapshot;
  assert.equal(a.userPhone, null);
  assert.equal(a.userPhoneExplicitlySet, true);
  assert.equal(a.userPhotoUrl, null);
  assert.equal(a.userPhotoExplicitlySet, true);

  const filled = freshUid();
  await idbSetScopedBatch(filled, [
    { key: 'userPhone', value: '  0911223344 ' },
    { key: 'photoUrl', value: ' https://example.com/p.png ' },
    { key: 'profileUpdatedAt', value: 1234.6 },
    { key: 'alertSnoozedDate', value: '2026-12-22' },
    {
      key: 'linkedTelegram',
      value: { telegramId: 42.4, username: '  selam ', displayName: '   ', linkedAt: 99.7 },
    },
    { key: 'pendingRegistration', value: { phone: '0911', termsAccepted: true, termsAcceptedAt: 1 } },
  ]);
  const { snapshot: b, pendingReg } = await T.readScopedUserStateAsync(filled);
  assert.equal(b.userPhone, '0911223344');
  assert.equal(b.userPhoneExplicitlySet, true);
  assert.equal(b.userPhotoUrl, 'https://example.com/p.png');
  assert.equal(b.profileUpdatedAt, 1235);
  assert.equal(b.alertSnoozedDate, '2026-12-22');
  assert.deepEqual(b.linkedTelegram, {
    telegramId: 42,
    username: 'selam',
    displayName: 'Telegram User',
    linkedAt: 100,
  });
  assert.deepEqual(pendingReg, { phone: '0911', termsAccepted: true, termsAcceptedAt: 1 });

  const unset = (await T.readScopedUserStateAsync(freshUid())).snapshot;
  assert.equal(unset.userPhoneExplicitlySet, false);
  assert.equal(unset.userPhotoExplicitlySet, false);
});

test('readScopedUserStateAsync drops legacy sample scheduled calls and persists the cleanup', async () => {
  resetLocalStorage();
  const uid = freshUid();
  const real = makeScheduled({ id: 'sched-real' });
  await idbSetScoped(uid, 'scheduledCalls', [makeScheduled({ id: 'sched-sample-1' }), real]);

  const { snapshot } = await T.readScopedUserStateAsync(uid);
  assert.deepEqual(snapshot.scheduledCalls.map((s) => s.id), ['sched-real']);

  // The cleanup write is fire-and-forget; give it a moment to land.
  await new Promise((r) => setTimeout(r, 50));
  const stored = (await idbGetAllScopedForUser(uid)).scheduledCalls as ScheduledCall[];
  assert.deepEqual(stored.map((s) => s.id), ['sched-real']);
});

// ---------------------------------------------------------------------------
// Legacy localStorage -> IndexedDB migration
// ---------------------------------------------------------------------------

test('legacy per-user localStorage data is moved into IndexedDB on first read', async () => {
  resetLocalStorage();
  const uid = freshUid();
  const calls = [makeCall()];
  localStorage.setItem(T.userStorageKey(uid, 'calls'), JSON.stringify(calls));
  localStorage.setItem(T.userStorageKey(uid, 'profile'), JSON.stringify('Legacy Name'));
  // pinLockout and welcomeDismissed intentionally stay in localStorage.
  localStorage.setItem(T.userStorageKey(uid, 'pinLockout'), JSON.stringify({ until: 1 }));

  const { snapshot } = await T.readScopedUserStateAsync(uid);
  assert.deepEqual(snapshot.calls, calls);
  assert.equal(snapshot.profileName, 'Legacy Name');

  const idb = await idbGetAllScopedForUser(uid);
  assert.deepEqual(idb.calls, calls);
  assert.equal(idb.profile, 'Legacy Name');
  assert.equal(localStorage.getItem(T.userStorageKey(uid, 'calls')), null);
  assert.equal(localStorage.getItem(T.userStorageKey(uid, 'profile')), null);
  assert.notEqual(localStorage.getItem(T.userStorageKey(uid, 'pinLockout')), null);
});

test('IndexedDB data wins over a stale legacy localStorage copy', async () => {
  resetLocalStorage();
  const uid = freshUid();
  await idbSetScoped(uid, 'profile', 'Current Name');
  localStorage.setItem(T.userStorageKey(uid, 'profile'), JSON.stringify('Stale Name'));

  const { snapshot } = await T.readScopedUserStateAsync(uid);
  assert.equal(snapshot.profileName, 'Current Name');
  assert.equal((await idbGetAllScopedForUser(uid)).profile, 'Current Name');
  assert.equal(localStorage.getItem(T.userStorageKey(uid, 'profile')), null);
});

// ---------------------------------------------------------------------------
// Clearing one user's data
// ---------------------------------------------------------------------------

test('clearUserScopedStorage wipes only that user, in IndexedDB and localStorage', async () => {
  resetLocalStorage();
  const victim = freshUid();
  const other = freshUid();
  await idbSetScoped(victim, 'calls', [makeCall()]);
  await idbSetScoped(other, 'calls', [makeCall()]);
  localStorage.setItem(T.userStorageKey(victim, 'pinLockout'), '{}');
  localStorage.setItem(T.userStorageKey(other, 'pinLockout'), '{}');

  await T.clearUserScopedStorage(victim);

  assert.deepEqual(await idbGetAllScopedForUser(victim), {});
  assert.equal(localStorage.getItem(T.userStorageKey(victim, 'pinLockout')), null);
  assert.equal(((await idbGetAllScopedForUser(other)).calls as CallRecord[]).length, 1);
  assert.notEqual(localStorage.getItem(T.userStorageKey(other, 'pinLockout')), null);
});

// ---------------------------------------------------------------------------
// Merging a Telegram workspace into a Google account
// ---------------------------------------------------------------------------

async function seedWorkspaces() {
  const fromUid = freshUid('tg');
  const toUid = freshUid('google');
  const shared = makeCall({ id: 'shared', name: null, tag: 'Work' });
  await idbSetScopedBatch(fromUid, [
    { key: 'calls', value: [shared, makeCall({ id: 'tg-only', timestamp: Date.UTC(2026, 5, 5) })] },
    { key: 'contacts', value: { '0911223344': makeContact({ name: '0911223344', notes: 'from tg' }) } },
    { key: 'favorites', value: ['0911223344'] },
    { key: 'profile', value: 'TG Name' },
    { key: 'tariffs', value: { ...T.createEmptySnapshot().tariffs, sim1RatePerMin: 3 } },
    { key: 'pinHash', value: 'tg-pin' },
    { key: 'autoLockMinutes', value: 1 },
  ]);
  await idbSetScopedBatch(toUid, [
    // Same call recorded under a different id: must be matched by number+time+duration.
    { key: 'calls', value: [{ ...shared, id: 'google-copy', name: 'Selam', tag: null }] },
    { key: 'contacts', value: { '0911223344': makeContact({ name: 'Selam G', notes: '' }) } },
    { key: 'favorites', value: ['0922000000'] },
    { key: 'profile', value: 'Google Name' },
  ]);
  return { fromUid, toUid };
}

test('merging a Telegram workspace adds missing data without overwriting the target', async () => {
  resetLocalStorage();
  const { fromUid, toUid } = await seedWorkspaces();

  const result = await T.mergeTelegramWorkspaceIntoGoogleUid(fromUid, toUid);
  assert.deepEqual(result, { callsAdded: 1, contactsMerged: 0 });

  const { snapshot } = await T.readScopedUserStateAsync(toUid);
  assert.deepEqual(snapshot.calls.map((c) => c.id).sort(), ['google-copy', 'tg-only']);
  const merged = snapshot.calls.find((c) => c.id === 'google-copy');
  assert.equal(merged?.name, 'Selam'); // target value kept
  assert.equal(merged?.tag, 'Work'); // empty target field filled from source
  assert.equal(snapshot.contacts['0911223344'].name, 'Selam G'); // real name beats phone-like name
  assert.equal(snapshot.contacts['0911223344'].notes, 'from tg');
  assert.deepEqual(snapshot.favoritesArray.sort(), ['0911223344', '0922000000']);
  assert.equal(snapshot.profileName, 'Google Name'); // not overwritten
  assert.equal(snapshot.tariffs.sim1RatePerMin, 3); // target had no tariffs
  assert.equal(snapshot.pinHash, 'tg-pin'); // target had no PIN
  assert.equal(snapshot.autoLockMinutes, 1);
});

test('merging the same Telegram workspace twice adds nothing the second time', async () => {
  resetLocalStorage();
  const { fromUid, toUid } = await seedWorkspaces();

  await T.mergeTelegramWorkspaceIntoGoogleUid(fromUid, toUid);
  const afterFirst = await idbGetAllScopedForUser(toUid);

  const second = await T.mergeTelegramWorkspaceIntoGoogleUid(fromUid, toUid);
  assert.equal(second.callsAdded, 0);
  const afterSecond = await idbGetAllScopedForUser(toUid);
  assert.deepEqual(afterSecond.calls, afterFirst.calls);
  assert.deepEqual(afterSecond.contacts, afterFirst.contacts);
  assert.deepEqual(afterSecond.favorites, afterFirst.favorites);
});

test('merging is a no-op for a missing or identical uid', async () => {
  resetLocalStorage();
  const uid = freshUid();
  await idbSetScoped(uid, 'calls', [makeCall()]);
  assert.deepEqual(await T.mergeTelegramWorkspaceIntoGoogleUid('', uid), { callsAdded: 0, contactsMerged: 0 });
  assert.deepEqual(await T.mergeTelegramWorkspaceIntoGoogleUid(uid, uid), { callsAdded: 0, contactsMerged: 0 });
  assert.equal(((await idbGetAllScopedForUser(uid)).calls as CallRecord[]).length, 1);
});

// ---------------------------------------------------------------------------
// Backup export -> import round trip
// ---------------------------------------------------------------------------

test('a versioned backup parses back to the same calls, contacts and lists', () => {
  const calls = [makeCall(), makeCall({ id: 'call-2', timestamp: Date.UTC(2026, 5, 9), direction: 'missed', duration: 0 })];
  const contacts = [makeContact()];
  const scheduledCalls = [makeScheduled()];
  const json = buildVersionedBackupJson({
    calls,
    contacts,
    scheduledCalls,
    tags: ['Work', ' Work ', 'Family'],
    favorites: ['0911223344'],
    dismissedMissedIds: ['call-2'],
    mutedAlertKeys: ['alert-1'],
  });

  const pkg = parseBackupImport(json, 'backup.json');
  assert.equal(pkg.isBackup, true);
  assert.equal(pkg.invalid, 0);
  assert.deepEqual(
    pkg.calls.map((c) => buildCallDedupKey(c)).sort(),
    calls.map((c) => buildCallDedupKey(c)).sort(),
  );
  assert.deepEqual(pkg.contacts.map((c) => c.key), ['0911223344']);
  // Import gives scheduled calls fresh ids; the app de-duplicates them by
  // contact + scheduled time instead, so those are what must survive.
  assert.deepEqual(
    pkg.scheduledCalls.map((s) => [s.number, s.scheduledFor, s.status]),
    scheduledCalls.map((s) => [s.number, s.scheduledFor, s.status]),
  );
  assert.deepEqual(pkg.tags.sort(), ['Family', 'Work']);
  assert.deepEqual(pkg.favorites, ['0911223344']);
  assert.deepEqual(pkg.dismissedMissedIds, ['call-2']);
  assert.deepEqual(pkg.mutedAlertKeys, ['alert-1']);

  // Parsing the same file twice gives identical dedup keys, which is what lets the
  // app's import skip every call the second time.
  const again = parseBackupImport(json, 'backup.json');
  assert.deepEqual(again.calls.map((c) => buildCallDedupKey(c)), pkg.calls.map((c) => buildCallDedupKey(c)));
});
