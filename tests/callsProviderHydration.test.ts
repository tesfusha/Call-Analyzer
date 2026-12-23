// Hydration guard for the CallsContext split (Phase 4 of
// docs/CALLS_CONTEXT_SPLIT_PLAN.md).
//
// Mounts the real CallsProvider in a DOM (happy-dom) over a fake IndexedDB that
// already holds a signed-in user's data, with Firebase stubbed offline (see
// tests/helpers/firebaseStubs/). This is the offline/lie-fi boot: a verified
// cached session is loaded from IndexedDB before Firebase Auth answers.
//
// It asserts the invariant the split must keep: nothing writes that user's
// IndexedDB records before their data has been loaded into state, and no write
// ever replaces stored data with something else.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';

// Must run before anything imports Firebase, so everything below is imported dynamically.
register('./helpers/firebaseStubs/loader.mjs', import.meta.url);

const { GlobalRegistrator } = await import('@happy-dom/global-registrator');
GlobalRegistrator.register({ url: 'http://localhost/', width: 412, height: 915 });
// fake-indexeddb (and localStorage only if the DOM did not provide one).
await import('./helpers/browserStorageShim');
(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
// Lie-fi: the browser says it is online, but every request fails. This also
// keeps the test off the network (src/lib/firebase.ts probes Firestore with fetch).
const fetchAttempts: string[] = [];
globalThis.fetch = (async (input: unknown) => {
  fetchAttempts.push(String(input instanceof Request ? input.url : input));
  throw new TypeError('Failed to fetch');
}) as typeof fetch;

after(async () => {
  await GlobalRegistrator.unregister();
});

const React = await import('react');
const { act } = React;
const { createRoot } = await import('react-dom/client');
const { idbGetAllScopedForUser, idbSetScopedBatch } = await import('@/src/lib/idbStorage');
const { writeCachedSessionMeta } = await import('@/src/store/persistence/sessionCache');
const firebaseConfig = (await import('@/firebase-applet-config.json')).default;
const { CallsProvider, useCalls } = await import('@/src/store/CallsContext');
const defaults = await import('@/src/store/defaults');
type CallsContextValue = import('@/src/store/CallsContext').CallsContextValue;
type CallRecord = import('@/src/types/call').CallRecord;
type ContactProfile = import('@/src/types/call').ContactProfile;

type RecordedWrite = { op: 'put' | 'delete' | 'clear'; id: string; value?: unknown; loaded: boolean };

const UID = 'hydration-guard-user';
const writes: RecordedWrite[] = [];
let latest: CallsContextValue | null = null;
let loaded = false;

// Record every IndexedDB write, tagged with whether the user's data had been
// loaded into state when it happened.
const storeProto = (globalThis as unknown as { IDBObjectStore: { prototype: Record<string, unknown> } })
  .IDBObjectStore.prototype;
const originalPut = storeProto.put as (this: unknown, ...args: unknown[]) => unknown;
const originalDelete = storeProto.delete as (this: unknown, ...args: unknown[]) => unknown;
const originalClear = storeProto.clear as (this: unknown, ...args: unknown[]) => unknown;
let recording = false;
storeProto.put = function put(this: unknown, ...args: unknown[]) {
  const record = args[0] as { id?: string; value?: unknown };
  if (recording) writes.push({ op: 'put', id: String(record?.id), value: structuredClone(record?.value), loaded });
  return originalPut.apply(this, args);
};
storeProto.delete = function del(this: unknown, ...args: unknown[]) {
  if (recording) writes.push({ op: 'delete', id: String(args[0]), loaded });
  return originalDelete.apply(this, args);
};
storeProto.clear = function clear(this: unknown, ...args: unknown[]) {
  if (recording) writes.push({ op: 'clear', id: '*', loaded });
  return originalClear.apply(this, args);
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

let expectedCallCount = -1;

function Probe() {
  latest = useCalls();
  // Mark "loaded" during the render that first shows the stored calls. Effects
  // of that same commit (the save effects) run after this, so they count as
  // after loading; anything recorded before it counts as early.
  if (!loaded && latest.calls.length === expectedCallCount) loaded = true;
  return null;
}

async function waitFor(predicate: () => boolean, label: string, timeoutMs = 5000) {
  const start = Date.now();
  while (!predicate()) {
    if (Date.now() - start > timeoutMs) throw new Error(`timed out waiting for ${label}`);
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });
  }
}

test('offline boot loads the stored user data before anything writes it', async () => {
  const seeded = {
    calls: [
      makeCall(),
      makeCall({ id: 'call-2', timestamp: Date.UTC(2026, 5, 3), direction: 'outgoing', duration: 125 }),
    ],
    contacts: { '0911223344': makeContact() },
    favorites: ['0911223344'],
    profile: 'Abebe',
    scheduledCalls: [
      {
        id: 'sched-1',
        number: '+251911223344',
        name: 'Selam',
        scheduledFor: Date.UTC(2030, 0, 2, 9, 0, 0),
        note: null,
        status: 'pending',
        createdAt: Date.UTC(2026, 5, 1, 9, 0, 0),
      },
    ],
    dismissedMissed: ['call-1'],
    mutedAlerts: ['missed:0911223344'],
    tariffs: { ...defaults.DEFAULT_TARIFF_CONFIG, sim1RatePerMin: 0.9, monthlyBudgetEtb: 750 },
    simLabels: { ...defaults.DEFAULT_SIM_LABELS, sim1Label: 'Work' },
    calendarPrefs: { ...defaults.DEFAULT_CALENDAR_PREFS, dateDisplay: 'both' },
    reminderPrefs: { ...defaults.DEFAULT_REMINDER_PREFS, eventLeadDays: 5 },
    expandedSettingsSections: ['appearance'],
    snoozedQuietUntil: { '0911223344': Date.UTC(2030, 0, 1) },
    pinHash: 'hash-123',
    autoLockMinutes: 15,
  };
  await idbSetScopedBatch(
    UID,
    Object.entries(seeded).map(([key, value]) => ({ key, value })),
  );
  const before = await idbGetAllScopedForUser(UID);
  expectedCallCount = seeded.calls.length;
  writeCachedSessionMeta({
    uid: UID,
    displayName: 'Abebe',
    email: 'abebe@example.com',
    photoURL: null,
    emailVerified: true,
    providerId: 'password',
    projectId: firebaseConfig.projectId,
  });

  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  recording = true;
  try {
    await act(async () => {
      root.render(React.createElement(CallsProvider, null, React.createElement(Probe)));
    });
    await waitFor(() => loaded, 'stored calls to load');
    // Let the save effects that follow loading run.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 600));
    });
    recording = false;

    assert.equal(latest?.profileName, 'Abebe');
    assert.deepEqual(
      latest?.calls.map((c) => c.id).sort(),
      seeded.calls.map((c) => c.id).sort(),
    );
    assert.deepEqual(Object.keys(latest?.contacts ?? {}), Object.keys(seeded.contacts));
    // Every seeded slice reached state.
    const v = latest!;
    assert.deepEqual([...v.favorites], seeded.favorites);
    assert.deepEqual(v.scheduledCalls.map((c) => c.id), ['sched-1']);
    assert.deepEqual([...v.dismissedMissedIds], seeded.dismissedMissed);
    assert.deepEqual(v.mutedAlertKeys, seeded.mutedAlerts);
    assert.deepEqual(v.tariffs, seeded.tariffs);
    assert.deepEqual(v.simLabels, seeded.simLabels);
    assert.deepEqual(v.calendarPrefs, seeded.calendarPrefs);
    assert.deepEqual(v.reminderPrefs, seeded.reminderPrefs);
    assert.deepEqual(v.expandedSettingsSections, seeded.expandedSettingsSections);
    assert.deepEqual(v.snoozedQuietUntil, seeded.snoozedQuietUntil);
    assert.equal(v.pinEnabled, true);
    assert.equal(v.autoLockMinutes, 15);

    const userWrites = writes.filter((w) => w.id.startsWith(`${UID}::`) || w.op === 'clear');
    const early = userWrites.filter((w) => !w.loaded);
    assert.deepEqual(early, [], 'nothing may write the user\'s records before their data is loaded');

    for (const w of userWrites) {
      const key = w.id.slice(`${UID}::`.length) as keyof typeof seeded;
      assert.notEqual(w.op, 'delete', `${w.id} was deleted`);
      if (key in seeded) {
        assert.deepEqual(w.value, seeded[key], `${w.id} was rewritten with different data`);
      }
    }

    const stored = await idbGetAllScopedForUser(UID);
    for (const key of Object.keys(before)) {
      assert.deepEqual(stored[key], before[key], `stored ${key} changed`);
    }
  } finally {
    recording = false;
    await act(async () => {
      root.unmount();
    });
  }
});

test('contact edits made after loading are saved for that user', async () => {
  const uid = 'hydration-guard-contacts';
  loaded = false;
  latest = null;
  expectedCallCount = 2;
  await idbSetScopedBatch(uid, [
    {
      key: 'calls',
      value: [
        makeCall(),
        makeCall({ id: 'call-2', number: '+251922334455', name: 'Kebede', timestamp: Date.UTC(2026, 5, 3) }),
      ],
    },
    { key: 'contacts', value: { '0911223344': makeContact() } },
  ]);
  writeCachedSessionMeta({
    uid,
    displayName: 'Abebe',
    email: 'abebe@example.com',
    photoURL: null,
    emailVerified: true,
    providerId: 'password',
    projectId: firebaseConfig.projectId,
  });

  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  // Calls and contacts are saved 180 ms after the last change.
  const settle = () =>
    act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 400));
    });
  try {
    await act(async () => {
      root.render(React.createElement(CallsProvider, null, React.createElement(Probe)));
    });
    await waitFor(() => loaded, 'stored calls to load');
    await settle();

    await act(async () => {
      latest!.upsertContactProfile(
        makeContact({ key: '0922334455', number: '+251922334455', name: 'Kebede', tag: 'Work' }),
      );
    });
    await settle();
    let stored = await idbGetAllScopedForUser(uid);
    assert.deepEqual(Object.keys(stored.contacts as object).sort(), ['0911223344', '0922334455']);

    await act(async () => {
      latest!.mergeContacts('+251922334455', '+251911223344', 'Selam');
    });
    await settle();
    stored = await idbGetAllScopedForUser(uid);
    const storedCalls = stored.calls as CallRecord[];
    assert.equal(storedCalls.find((c) => c.id === 'call-2')?.number, '+251911223344');

    await act(async () => {
      latest!.removeContactProfile('0922334455');
    });
    await settle();
    stored = await idbGetAllScopedForUser(uid);
    assert.deepEqual(Object.keys(stored.contacts as object), ['0911223344']);
    assert.deepEqual(Object.keys(latest!.contacts), ['0911223344']);
  } finally {
    await act(async () => {
      root.unmount();
    });
  }
});
