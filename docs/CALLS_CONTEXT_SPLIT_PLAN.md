# Plan: Splitting `src/store/CallsContext.tsx`

Status: draft · Scope: refactor only, no user-visible behaviour change

## Why

`CallsContext.tsx` is **11,641 lines** and holds almost all client state.

- `CallsProvider()` runs from L1527 to L11634, about 10,100 lines. It contains 84 `useState`, 150 `useCallback` and 71 `useEffect` calls.
- `CallsContextValue` (L742–1037) exposes **228 fields and actions** through one `useMemo` value. Its dependency array is about 230 lines long.
- **48 files** call `useCalls()`. Most read 2–4 fields, for example `const { uiLang, setUiLang } = useCalls()`. Any of the ~84 state changes creates a new context value, so every consumer re-renders. That includes a call-log sync tick re-rendering a component that only reads `uiLang`.
- The graphify knowledge graph puts `CallsProvider()` (153 edges) and `CallsContextValue` (132 edges) at the top of its most-connected nodes. The "Calls Context API" community has the lowest cohesion score in the graph (0.015). The file's own nodes fall into separate communities: the context API, the state store and sanitizers, IndexedDB storage, and the Capacitor bridge.

Goals, in order:

1. Make the code easier to change safely, through smaller files with clear owners.
2. Stop unrelated re-renders.
3. Keep persisted data and behaviour exactly as they are.

## Constraints the split must respect

These come from how the provider works today. Breaking any of them loses user data.

1. **Atomic hydration.** When the uid changes, `readScopedUserStateAsync(uid)` (L1177) loads one `ScopedUserSnapshot` (L1086, about 39 slices). `applySnapshotToState` (L2219) then applies all of it in one pass, and `setHydratedUid(uid)` (L3636) is called at the end. If the slices hydrated separately, the UI would briefly show defaults.
2. **Persistence gate.** Each slice is written back with `idbSetScoped(hydratedUid, …)` (L2308 onward), and only once `hydratedUid` is set. A slice that persists before hydration finishes would overwrite real data with defaults. **This is the main data-loss risk.**
3. **Cross-slice operations** touch every slice at once and need one coordinator:
   - `mergeTelegramWorkspaceIntoGoogleUid` (L1390)
   - `importBackupPackage`
   - `deleteAllLocalData` and `deleteUserAccount`
   - sign-out (`setHydratedUid(null)` at L3465, L3763, L3805, L3887, L5317, L5556)
   - demo showcase load and clear
4. **Shared helpers used by every domain.** `showNotice` (L2553) is called about 150 times inside the provider, and `t` (L10356) is used inside actions. Both must sit in the lowest provider layer.
5. **Derived data spans domains.** `contactStatuses`, `topContactStatuses`, streaks, score and milestones are computed from `calls` and `contacts` together, keyed by `getContactKey()`.

## Target shape

```text
src/store/
  CallsContext.tsx            # thin: composes providers + legacy useCalls()
  persistence/
    storageKeys.ts            # *_KEY constants, SCOPED_SUFFIXES, userStorageKey
    scopedSnapshot.ts         # ScopedUserSnapshot, createEmptySnapshot, readScopedUserStateAsync
    sessionCache.ts           # cached session meta, session hint, project-uid migration
    workspaceMerge.ts         # mergeTelegramWorkspaceIntoGoogleUid
    authErrors.ts             # mapFirebaseAuthError, detectAuthProvider
  hydration/
    HydrationProvider.tsx     # owns uid → snapshot → hydratedUid; registers slices
  slices/
    notice.tsx       NoticeContext       showNotice, popNotifications
    i18n.tsx         I18nContext         uiLang, setUiLang, t
    appearance.tsx   AppearanceContext   theme*, font*, dateHeaderStyle, nav styles, layouts
    auth.tsx         AuthContext         authUser, cachedSession, isGuest, isAdmin, sign-in/out, auth prompt, profile
    security.tsx     SecurityContext     PIN, lock, autoLock, biometrics
    settings.tsx     SettingsContext     tariffs, SIM*, calendarPrefs, reminderPrefs, voiceBundles, expandedSettingsSections
    calls.tsx        CallsDataContext    calls, scheduledCalls, favorites, dismissed*, tags, import/patch/remove, unseen/new ids
    contacts.tsx     ContactsContext     contacts + phone-number actions, syncPhoneContacts
    sync.tsx         SyncContext         syncStatus, phone call-log sync, cloud call-log sync, device stats
    engagement.tsx   EngagementContext   streaks, badges, score, milestones, contactStatuses, wishes, quiet contacts
    alerts.tsx       AlertsContext       alert prefs, mute/snooze/read, notification permission, native alarms
    broadcasts.tsx   BroadcastsContext   active/dismissed broadcasts, career and admin chat pointers
    admin.tsx        AdminContext        registered users, daily active, broadcast CRUD, release config
```

Provider order, outermost first. Each layer may only read from the layers above it.

`Notice → I18n → Appearance → Auth → Hydration → Security → Settings → Calls/Contacts → Sync → Engagement → Alerts → Broadcasts → Admin`

Appearance and i18n live in device-scoped localStorage (`THEME_KEY` and the other device keys at L301–311), not in the per-uid snapshot. That is why they can sit above Auth.

## Phases

Each phase ships as its own PR. After each one, `npm run lint`, `npm test` and `npm run build` must pass and the app must behave the same.

### Phase 0: Safety net

- Add characterization tests for the pure helpers before moving them:
  - `readScopedUserStateAsync` and its sanitizers (needs `fake-indexeddb` as a dev dependency)
  - `createEmptySnapshot`
  - the cached-session and uid-migration helpers
  - `mapFirebaseAuthError`
  - `sanitizeAutoLockMinutes`
- Add a backup round-trip test: export, then import twice, with zero duplicates. This matches item 5 of the README phone checklist.
- Record a re-render baseline with the React Profiler for three actions: changing the language, a call-log sync, and opening the Calls tab.

### Phase 1: Move the pure code out (no React changes)

- Move L1–1526 module-level code that doesn't need React into `src/store/persistence/*`. That is about 1,200 lines: keys, types, session cache, snapshot read, workspace merge and error mapping.
- `CallsContext.tsx` re-exports the public types (`ThemePreference`, `AutoLockMinutes`, `ImportCounts` and the rest), so no import elsewhere changes.
- Risk: very low. The diff only moves code.

### Phase 2: Split the published value, not the state

- `CallsProvider` keeps all its state. Instead of one memoized value, it builds one `useMemo` per slice (from the list above) and nests their providers.
- `useCalls()` stays working, either by reading every slice context and merging them or by keeping the old combined context alongside.
- Add narrow hooks: `useNotice()`, `useI18n()`, `useAppearance()`, `useAuth()`, `useSettings()`, `useCallsData()`, `useContacts()`, and so on.
- This phase alone fixes the re-render problem for anything that moves to a narrow hook. State doesn't move yet, so hydration and persistence are untouched.

### Phase 3: Move consumers to the narrow hooks

Start with the fields many files read:

| Hook | Files using it today | Notes |
|---|---|---|
| `useNotice()` | 25 (`showNotice`) | biggest win |
| `useI18n()` | 12 (`uiLang`), 5 (`t`) | rarely changes |
| `useAuth()` | 12 (`authUser`, `openAuthPrompt`), 8 (`isGuest`, `isAdmin`, `cachedSession`) | |
| `useContacts()` / `useCallsData()` | 19 / 16 | |
| `useSettings()` | 8–9 (`calendarPrefs`, `tariffs`, `simLabels`) | |

Order: small leaf components first, then the modals (`RemindersModal` uses 36 fields, `ContactDetailModal` 26), then the preview shells (`AppShellV106`, `V107` and `V110`, about 16 each). Do `App.tsx` (99 fields) last.

`App.tsx` hands many fields down as props to the tabs, which is why 55 fields look unused when you only look at direct consumers. When a tab moves to a narrow hook, delete the matching prop from `App.tsx` and from that tab's props type (`SettingsTabProps`, `CallsTabProps` and so on).

### Phase 4: Move state into slice modules, behind one hydration coordinator

- Create `HydrationProvider`. It owns `uid → readScopedUserStateAsync → hydratedUid`, and exposes `registerSlice({ apply(snapshot), reset() })` plus `hydratedUid`.
- Each slice module owns its own `useState`, actions and persist effect, and the persist effect stays gated on `hydratedUid` exactly as today. Each slice registers `apply` and `reset` so that one snapshot still hydrates everything in a single pass.
- Cross-slice operations from Constraint 3 live in the coordinator and call each slice's `apply` and `reset`.
- Migrate in order of risk, least coupled first:
  1. Appearance and i18n (device-scoped, not in the snapshot)
  2. Notice and pop notifications
  3. Admin and broadcasts (mostly Firestore calls, little local state)
  4. Security (PIN and biometrics)
  5. Settings prefs
  6. Alerts
  7. Engagement (derived; reads Calls and Contacts)
  8. Contacts
  9. Calls and Sync
  10. Auth last, because everything keys off the uid
- Bring `useEffect`s along with the state they write. An effect that reads several slices goes to the lowest slice it reads, or to the coordinator.

> **Revised during implementation.** Separate providers above `CallsProvider` don't work here: slices write to each other, share one `stateRef`, and save to the cloud through functions inside the provider. Each slice is instead a hook in `src/store/slices/` that `CallsProvider` calls where the slice's code used to start, and `applySnapshotToState` stays the single hydration point. See the Phase 4 status in `docs/AGENT_INSTRUCTIONS.md` for what has moved, the hydration guard test, and why the remaining slices need a different refactor.

### Phase 5: Clean up

- Remove `useCalls()` once nothing calls it, or keep it as a thin deprecated wrapper for the preview lab.
- Delete re-exports nobody uses, and the props in `App.tsx` that are no longer passed down.
- Run `graphify update .` and confirm the new slice files form cohesive communities.

## Verification after each phase

- `npm run lint`, `npm run lint:rules`, `npm test` and `npm run build` all pass.
- Profiler comparison against the Phase 0 baseline, from Phase 2 onward.
- Manual pass of the README "Android APK & Physical Phone Checklist", items 1, 5 and 6 at minimum:
  - an in-place upgrade keeps all data
  - signing out and back in keeps local data
  - importing a backup twice creates no duplicates
  - the screen lock and Back button behave the same
- Telegram sign-in followed by linking Google, which exercises the workspace merge.
- Delete all local data, then confirm every slice resets.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| A slice persists defaults before hydration and wipes real data | Keep the `hydratedUid` gate in every slice. Add a test that mounts the providers with a pre-filled fake IndexedDB and checks nothing is overwritten before hydration |
| UI shows defaults briefly on sign-in | Hydration stays one pass through `registerSlice().apply` |
| A cross-slice operation forgets a slice | Each slice must register `reset` and `apply`. Add a test that adds a field to the snapshot and checks it is applied and reset |
| Long-lived branch drifting from active feature work | One PR per phase; Phases 1–3 are mechanical and can merge quickly |
| Provider order cycle (for example, Auth needing Notice and Notice needing the uid) | Notice and i18n never depend on the uid; the layering rule is checked in review |

## Effort estimate

| Phase | Size |
|---|---|
| 0 | ~1 day |
| 1 | ~0.5 day |
| 2 | ~1 day |
| 3 | ~2–3 days, spread over several small PRs |
| 4 | ~4–6 days; the slices are independent PRs |
| 5 | ~0.5 day |
