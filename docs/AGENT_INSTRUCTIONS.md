# Agent Instructions: Call Analyzer - ETH

You are working in the `Call-Analyzer` repository: a React 19, TypeScript and Vite app wrapped for Android with Capacitor (`com.callanalyzer.eth`), plus an Express backend in `server.ts`. Read this whole file before starting. Do the tasks in order. Each numbered task ships as its own commit or PR.

---

## 0. Ground rules (always apply)

1. **Use the knowledge graph before reading code.** If `graphify-out/graph.json` exists:
   - run `graphify query "<question>"` before you grep or open source files
   - use `graphify path "<A>" "<B>"` to see how two things are connected
   - use `graphify explain "<node>"` to see one concept's links
   
   Read raw files only at the lines the graph points you to. After changing code, run `graphify update .`. (This comes from `AGENTS.md`.)
2. **No behaviour change.** This work is refactoring only. Users must not notice anything different.
3. **Do not lose user data.** All call, contact and wish data lives in per-user IndexedDB (`${uid}::*`). Never write default values over stored data. See the hydration rules in Task 2.
4. **Every commit must pass:**
   ```bash
   npm run lint        # tsc --noEmit
   npm run lint:rules  # firestore rules
   npm test            # tsx --test tests/*.test.ts
   npm run build
   ```
5. Keep commits small and mechanical. Do not mix moving code with changing logic in one commit.
6. Never commit secrets, `.env` files, or these local files:
   - `graphify-out/.graphify_python`
   - `graphify-out/.graphify_root`
   - `graphify-out/20*/` (dated backups)
   - `graphify-out/cache/`

---

## 1. Get the branch onto GitHub

Branch: `claude/wizardly-heisenberg-czo3r9`, based on `57b3a31` ("Remove Notification health diagnostics…").

These 4 commits were made but **not pushed**, because the earlier session had no GitHub access (403):

| Commit | Content |
|---|---|
| `9e051f6` | Adds `graphify-out/` (`graph.json`, `graph.html`, `GRAPH_REPORT.md`, `manifest.json`, `cost.json`) |
| `959a27f` | `.gitignore`: `graphify-out/.graphify_python`, `graphify-out/.graphify_root` |
| `f931a57` | Adds `docs/CALLS_CONTEXT_SPLIT_PLAN.md` |
| `997aa53` | `.gitignore`: `graphify-out/.graphify_labels.json.sig`, `graphify-out/20[0-9][0-9]-[0-9][0-9]-[0-9][0-9]/` |

**If those commits are not on the remote**, recreate them:

1. Add the four `.gitignore` lines above.
2. Rebuild the graph:
   ```bash
   uv tool install graphifyy   # or: pipx install graphifyy
   graphify update .           # code-only, free; full build with docs: run /graphify . in your agent
   ```
   The earlier build used these excludes in `graphify-out/.graphify_build.json`:
   `{"excludes": [".claude/skills/**", "**/*.png", "**/*.ogg"]}`.
   Those files are launcher icons, splash screens, sound effects and vendored skill prompts, and they add nothing useful to the graph.
3. Commit `graph.json`, `graph.html`, `GRAPH_REPORT.md`, `manifest.json` and `cost.json`, then commit this file. Task 2 below fully replaces `docs/CALLS_CONTEXT_SPLIT_PLAN.md`.

**Done when** the branch is on the remote and `git status` is clean.

---

## 2. Split `src/store/CallsContext.tsx` (main task)

### The problem

- The file is **11,641 lines**.
- `CallsProvider()` runs from **L1527 to L11634**, about 10,100 lines, with 84 `useState`, 150 `useCallback` and 71 `useEffect` calls.
- `CallsContextValue` (**L742–1037**) exposes **228 fields and actions** through one `useMemo` value (L11161), and its dependency array is about 230 lines long.
- **48 files** call `useCalls()`, and most read only 2–4 fields. Any state change creates a new context value, so all of them re-render.
- In the knowledge graph, `CallsProvider()` (153 edges) and `CallsContextValue` (132 edges) are the two most connected nodes. The "Calls Context API" community has the lowest cohesion in the graph (0.015).

### Constraints you must not break

1. **Atomic hydration.** When the uid changes:
   - `readScopedUserStateAsync(uid)` (L1177) loads one `ScopedUserSnapshot` (L1086) holding about 39 slices
   - `applySnapshotToState` (L2219) applies the whole snapshot in one pass
   - `setHydratedUid(uid)` (L3636) is called last
   
   Slices must not hydrate separately, or the UI briefly shows defaults.
2. **Persistence gate.** Every slice is saved with `idbSetScoped(hydratedUid, …)` (L2308 onward), and only after `hydratedUid` is set. **A slice that saves before hydration finishes wipes real user data.** Keep this gate in every slice.
3. **Operations that touch every slice** need one central coordinator:
   - `mergeTelegramWorkspaceIntoGoogleUid` (L1390)
   - `importBackupPackage`
   - `deleteAllLocalData` and `deleteUserAccount`
   - demo showcase load and clear
   - the sign-out and uid-reset paths (`setHydratedUid(null)` at L3465, L3763, L3805, L3887, L5317, L5556)
4. **Shared helpers belong in the lowest layer.** `showNotice` (L2553) is called about 150 times inside the provider, and `t` (L10356) is used inside actions.
5. **Derived data spans domains.** `contactStatuses`, streaks, score and milestones are computed from `calls` and `contacts` together, keyed by `getContactKey()`.

### Target structure

```text
src/store/
  CallsContext.tsx          # thin: composes providers + legacy useCalls()
  persistence/              # storageKeys, scopedSnapshot, sessionCache, workspaceMerge, authErrors
  hydration/HydrationProvider.tsx
  slices/
    notice.tsx       showNotice, popNotifications
    i18n.tsx         uiLang, setUiLang, t
    appearance.tsx   theme*, font*, dateHeaderStyle, nav/layout styles
    auth.tsx         authUser, cachedSession, isGuest, isAdmin, sign-in/out, auth prompt, profile
    security.tsx     PIN, lock, autoLock, biometrics
    settings.tsx     tariffs, SIM*, calendarPrefs, reminderPrefs, voiceBundles, expandedSettingsSections
    calls.tsx        calls, scheduledCalls, favorites, dismissed*, tags, import/patch/remove, unseen ids
    contacts.tsx     contacts + phone-number actions, syncPhoneContacts
    sync.tsx         syncStatus, phone + cloud call-log sync, device stats
    engagement.tsx   streaks, badges, score, milestones, contactStatuses, wishes, quiet contacts
    alerts.tsx       alert prefs, mute/snooze/read, notification permission, native alarms
    broadcasts.tsx   active/dismissed broadcasts, career/admin chat pointers
    admin.tsx        registered users, daily active, broadcast CRUD, release config
```

Provider order, outermost first. A layer may only read from layers above it:

`Notice → I18n → Appearance → Auth → Hydration → Security → Settings → Calls/Contacts → Sync → Engagement → Alerts → Broadcasts → Admin`

Appearance and i18n live in device-scoped localStorage (keys at L301–311), not in the per-user snapshot. That is why they can sit above Auth.

### Phases (one PR each)

**Phase 0: Safety net**
- Add tests for:
  - `readScopedUserStateAsync` and its sanitizers (add `fake-indexeddb` as a dev dependency)
  - `createEmptySnapshot`
  - the cached-session and project-uid migration helpers
  - `mapFirebaseAuthError`
  - `sanitizeAutoLockMinutes`
- Add a backup round-trip test: export, then import twice, with zero duplicates.
- Record a re-render baseline with the React Profiler for three actions: changing the language, a call-log sync, and opening the Calls tab.
- Done when the tests pass on the current code without any changes to it.

> **Status: done.**
> - `tests/callsContextPersistence.test.ts` has 27 tests, run by `npm test`. They cover every item above, plus the Telegram workspace merge, merging twice, legacy localStorage → IndexedDB migration, clearing one user's data, and the one-time defaults migration.
> - `tests/helpers/browserStorageShim.ts` gives Node `localStorage` and `fake-indexeddb`. Import it first in any test file that touches the store.
> - The only change to `CallsContext.tsx` is a test-only `export const __callsContextTesting` at the end of the file. No function body changed. In Phase 1, point the tests at the new `src/store/persistence/*` modules and delete that export.
> - `importBackupPackage` lives inside the React provider and calls `setState`, so it can't be tested yet. The backup test covers export → parse instead, and that parsing the same file twice gives identical de-duplication keys. Add a real "import twice" test once Phase 4 moves the import logic out of the provider.
> - Re-render baseline: recorded during Phase 3 with `qa/render-counts/measure-renders.cjs` (guest mode, production build without minification). The numbers are in the Phase 3 status below. A call-log sync can't be measured in a browser: it needs the Android app with a real call log.

**Phase 1: Move the pure code out**
- Move the non-React module code from L1–1526 into `src/store/persistence/*`.
- `CallsContext.tsx` re-exports the public types (`ThemePreference`, `AutoLockMinutes`, `ImportCounts` and the rest), so no other import changes.
- Done when the diff only moves code and Phase 0 tests still pass.

> **Status: done.** `CallsContext.tsx` went from 11,641 to 10,889 lines. The moved code lives in six modules under `src/store/persistence/`:
>
> | File | Contents |
> |---|---|
> | `storageKeys.ts` | key names, `SCOPED_SUFFIXES`, `userStorageKey` |
> | `deviceStorage.ts` | `readJson`/`writeJson`, the defaults migration, `clearUserScopedStorage` |
> | `authHelpers.ts` | `detectAuthProvider`, `mapFirebaseAuthError` |
> | `sessionCache.ts` | cached session and Firebase project uid migration |
> | `scopedSnapshot.ts` | `ScopedUserSnapshot`, `createEmptySnapshot`, `readScopedUserStateAsync` |
> | `workspaceMerge.ts` | `mergeTelegramWorkspaceIntoGoogleUid` |
>
> - All 35 moved blocks are identical to the original apart from an added `export`.
> - The context API types (`ThemePreference`, `ImportCounts` and the rest) stayed in `CallsContext.tsx`; they move with their slices in Phase 4 (the appearance types now live in `src/store/slices/appearance.ts` and are re-exported). The moved types (`AutoLockMinutes`, `CachedSessionMeta`, `CachedSessionProvider`, `LinkedTelegramMeta`) are re-exported from `CallsContext.tsx`.
> - The Phase 0 tests now import the new modules directly, and the test-only `__callsContextTesting` export is gone.
> - One source-text check in `tests/app.test.ts` (the Telegram / Connect Google test) now reads `CallsContext.tsx` plus `src/store/persistence/*.ts`. Other source-text checks in that file still read `CallsContext.tsx` alone. When a later phase moves code they look for, point them at the files that now hold it; don't delete them.

**Phase 2: Split the published value, not the state**
- `CallsProvider` keeps all its state but builds one `useMemo` per slice and nests one provider per slice.
- Add the narrow hooks `useNotice()`, `useI18n()`, `useAppearance()`, `useAuth()`, `useSettings()`, `useCallsData()`, `useContacts()` and the rest.
- `useCalls()` keeps returning the full combined object.
- Done when nothing that renders has changed and all existing consumers still compile.

> **Status: done.** The slice types, contexts and hooks are in `src/store/callsSlices.ts`:
>
> | Hook | Slice |
> |---|---|
> | `useNotice()` | toasts and pop notifications |
> | `useI18n()` | `uiLang`, `setUiLang`, `t` |
> | `useAppearance()` | theme, fonts, layout styles |
> | `useAuth()` | account, sign-in/out, profile, onboarding flags |
> | `useSecurity()` | PIN and biometrics |
> | `useSettings()` | tariffs, SIMs, calendar/reminder prefs, voice bundles, expanded sections |
> | `useCallsData()` | calls, scheduled calls, favorites, tags, imports, demo data, `deleteAllLocalData` |
> | `useContacts()` | contact profiles and phone numbers |
> | `useSync()` | sync status, phone and cloud call-log sync |
> | `useEngagement()` | streaks, score, badges, milestones, contact statuses, wishes, quiet contacts |
> | `useAlerts()` | alert prefs, mute/snooze/read, notification permission, native alarms |
> | `useBroadcasts()` | broadcasts and career/admin chat pointers |
> | `useAdmin()` | registered users, daily actives, broadcast CRUD, release config |
>
> - Each slice memo uses the original value entries verbatim, and the 228 original dependencies are split so each is used by exactly one slice (checked by script).
> - The combined value for `useCalls()` is now the 13 slices spread together, memoized on the slices.
> - `sliceCoverageCheck` in `callsSlices.ts` fails the type check, naming the field, if a `CallsContextValue` field is not in a slice. When you add a context field, add it to a slice as well.
> - Checked in Chromium against the production build: switching language both ways, guest mode (17 demo calls), and all six bottom tabs, with no page or console errors.
> - Re-renders are unchanged until components move off `useCalls()` in Phase 3.

**Phase 3: Move consumers to the narrow hooks**
- Move the most-read fields first:

  | Field | Files reading it |
  |---|---|
  | `showNotice` | 25 |
  | `contacts` | 19 |
  | `calls` | 16 |
  | `uiLang`, `authUser`, `openAuthPrompt` | 12 each |
  | `calendarPrefs` | 9 |
  | `isAdmin`, `isGuest`, `cachedSession`, `tariffs`, `scheduledCalls` | 8 each |

- Component order: leaf components first, then `RemindersModal` (36 fields) and `ContactDetailModal` (26), then the preview shells (`src/preview/v106`, `v107`, `v110`, about 16 each). Do `src/App.tsx` (99 fields) **last**.
- `App.tsx` passes many fields down as props. When a tab moves to a hook, delete that prop from `App.tsx` and from the tab's props type (`SettingsTabProps`, `CallsTabProps`, `UsageTabProps`, `EthiopianCalendarViewProps`).
- Done when the Profiler shows fewer re-renders than the Phase 0 baseline for the three actions.

> **Status: done.** No component calls `useCalls()` any more; each reads the slice hooks it needs.
> - 44 components had their `const { … } = useCalls()` split into one destructure per slice hook. A script checked that every file binds exactly the same names (including renames and defaults) as before, each from the right hook.
> - `CallsTab`, `SettingsTab` and `AdminTab` pass the whole context object to an inner memoized component that skips re-renders while the tab is hidden (`areActiveTabPropsEqual`). Each now has a small hook (`useCallsTabCallsCtx` and so on) that reads only the fields that tab uses and returns them in one `useMemo`. The inner destructure is unchanged, and a script checked that the hook's fields, memo object and dependencies all match it.
> - `AnalyticsTab`, `UsageTab`, `CareerTab` and `EthiopianCalendarView` only used `useCalls` as a type; they now use `CallsContextValue`.
> - No tab receives a context field as a prop (their props are all callbacks and flags), so there were no props to delete from `App.tsx`.
> - `App.tsx` was converted too, but it reads fields from 12 of the 13 slices, so it still re-renders on almost every context change.
> - Re-render counts from `qa/render-counts/measure-renders.cjs`, guest mode:
>
>   | Action | Phase 2 | Phase 3 |
>   |---|---|---|
>   | Mark alerts read (Calls tab open) | 276 | **111** |
>   | Snooze alerts today (Calls tab open) | 276 | **111** |
>   | Switch language | 137 | 137 |
>   | Open the Calls tab | 407 | 407 |
>   | Open the Analytics tab | about 6,450 | about 6,450 (chart animation; varies by run) |
>
> - The win is on changes to a narrow slice: the Calls tab content and its contact rows no longer re-render when alerts change. Switching language can't improve, because nearly every component reads `t`. Opening a tab is local state in `App.tsx`, not context.
> - The "fewer re-renders for all three actions" goal is not met for language and tab-open, for the reasons above, and a call-log sync can't be measured in a browser. Splitting `App.tsx` so the shell doesn't read 12 slices is the next real gain, and is not part of this plan's phases.

**Phase 4: Move state into slices behind one hydration coordinator**
- `HydrationProvider` owns `uid → readScopedUserStateAsync → hydratedUid` and exposes `registerSlice({ apply(snapshot), reset() })` plus `hydratedUid`.
- Each slice owns its `useState`, actions and save effect, with the `hydratedUid` gate unchanged. The coordinator still applies one snapshot to every slice in a single pass.
- The operations from Constraint 3 live in the coordinator.
- Migrate slices least-coupled first:
  1. appearance and i18n
  2. notice
  3. admin and broadcasts
  4. security
  5. settings
  6. alerts
  7. engagement
  8. contacts
  9. calls and sync
  10. auth last
- Move each `useEffect` along with the state it writes. An effect that reads several slices goes to the lowest one it reads, or to the coordinator.
- Add a test that mounts the providers over a pre-filled fake IndexedDB and asserts **nothing is overwritten before hydration**.
- Done when that test passes and the manual checks below pass.

> **Status: 5 slices moved and the hydration guard test added. The remaining slices are not worth moving mechanically (see below).**
>
> **Why the design changed.** The plan assumed each slice could become its own provider above `CallsProvider`, with a `HydrationProvider` coordinating them. The code doesn't allow that:
> - Slices write to each other. For example, `setUiLang` also rewrites `calendarPrefs`.
> - Their setters save to the cloud through `persistWorkspaceToCloud` and `ensureWorkspaceReady`, which live inside the provider.
> - About 210 places read or write one shared `stateRef` snapshot.
> - The cloud profile listener and backup import set appearance values directly.
>
> A provider above `CallsProvider` can't call functions that live inside it.
>
> **The pattern used instead.** Each slice is a hook in `src/store/slices/` that `CallsProvider` calls where the slice's code used to start:
> - The hook owns the slice's state, device-storage effects and the setters that need nothing else from the provider.
> - It returns the values, plus the raw setters and refs that the remaining provider code still needs.
> - Setters that save to the cloud or touch other slices stay in the provider and call those raw setters.
> - Because the hook is called at the same position, hook and effect order is unchanged.
> - `applySnapshotToState` in the provider remains the single hydration point, so loading stays atomic without a separate coordinator, and saves stay gated on `hydratedUid` as before.
>
> | Slice | Module | What stayed in the provider |
> |---|---|---|
> | Appearance | `slices/appearance.ts` (`useAppearanceState`) | `setThemeMode`, `toggleTheme` (cloud save), the profile listener and backup import (they set the theme and font through the raw setters) |
> | I18n | `slices/i18n.ts` (`useI18nState`) | `setUiLang` (also updates `calendarPrefs`, saves to the cloud, shows a notice) |
> | Notice | `slices/notice.ts` (`useNoticeState`) | the `pushPopNotificationRef` assignment |
> | Admin | `slices/admin.ts` (`useAdminRegistryActions`, `useAdminBroadcastActions`) | the user-facing broadcast feed (`activeBroadcasts`, `parseBroadcastDoc`, `refreshActiveBroadcasts`), passed in |
> | Contacts | `slices/contacts.ts` (`useContactActions`) | the contacts state (loading, phone sync and imports also set it); merging also rewrites calls, favorites and scheduled calls, so those setters are passed in |
>
> - Every move was checked by script to be verbatim. The one changed line is in the system dark-mode listener, which now updates `stateRef` through an `onSystemThemeResolved` callback.
> - Checked in Chromium against the Phase 3 build, with identical results:
>   - appearance: system dark mode, Light, Dark, font size and family, layout options, reload;
>   - language: switching on the landing page and in Settings, `<html lang>`, the saved value, reload;
>   - toast timing.
>
>   The admin actions need an admin account, so they were checked by type check and the verbatim comparison only.
> - `tests/app.test.ts` now reads the store through `readStoreSource()` (the provider plus `src/store/persistence/` and `src/store/slices/`), so "must not contain" checks cover every store file.
> - `CallsContext.tsx` is now 9,945 lines (11,066 before Phase 4).
> - The contact actions were also checked under the hydration harness as a signed-in user: create, add number, update number, make primary, look up, merge and remove give identical state and stored data on the old and new code.
>
> **Hydration guard test: done.** `tests/callsProviderHydration.test.ts` mounts the real `CallsProvider` under happy-dom over a fake IndexedDB that already holds a signed-in user's data, on the offline/lie-fi boot path (a verified cached session loads before Firebase Auth answers).
> - `tests/helpers/firebaseStubs/` points `firebase/app`, `firebase/auth` and `firebase/firestore` at offline stand-ins through a Node resolve hook that only this test file registers. Auth never reports a user, Firestore reads fail as offline, and `fetch` always fails, so the test never touches the network.
> - It records every IndexedDB write and asserts:
>   - every seeded slice reaches state;
>   - nothing writes the user's records before their data has loaded;
>   - no write replaces seeded data, and stored data is unchanged afterwards.
> - A second test checks that contact edits made after loading are saved for that user.
> - Checked against three regressions, each caught: a save effect that skips the `hydratedUid` gate, loading that skips favorites, and loading that skips tariffs.
> - To cover a new slice, seed its keys with values built from `src/store/defaults.ts` and assert they reach state. Don't seed keys that change on their own after loading (streaks, points, reconnect progress); the early-write check still covers them.
>
> **Why the remaining slices were not moved.** Their actions are tied into the rest of the provider. Moving each as a hook means passing in this many provider values (counted by script over the slice's actions):
>
> | Slice | Actions | Lines | Provider values a hook would need |
> |---|---|---|---|
> | Security | 12 | 426 | 23 (includes sign-in state; `signInWithBiometric` is really auth) |
> | Settings | 10 | 291 | 25 |
> | Alerts | 13 | 192 | 19 |
> | Engagement | 14 | 273 | 29 |
> | Sync | 7 | 193 | 25 |
> | Calls data | 23 | 954 | 82 |
> | Auth | 22 | 1,046 | 63 |
>
> A hook taking 20 to 80 arguments is harder to read than the code as it stands, and moving only the `useState` lines would leave the state's setters spread across the provider. The real fix is a different refactor:
> - pull the cloud workspace writes (`persistWorkspaceToCloud`, `ensureWorkspaceReady`) and the shared `stateRef` behind one small "workspace" module;
> - then split the auth bootstrap (sign-in, sign-out and the cached-session boot) from the data slices.
>
> That changes behavior-critical sign-in and sync code. Do it only with a test account for real signed-in and Android checks, and run the hydration guard after every step.

**Phase 5: Clean up**
- Remove `useCalls()`, or keep it as a deprecated wrapper used only by `src/preview/*`.
- Delete unused re-exports and props.
- Run `graphify update .` and confirm the slice files now form their own groups in the graph.

### Manual checks after Phases 2, 3 and 4

These are from the README "Android APK & Physical Phone Checklist":
- An in-place APK upgrade keeps calls, tags, contacts, wishes, streaks and settings.
- Signing out and back in keeps local data.
- Importing the same backup twice creates no duplicates.
- PIN lockout after 5 wrong attempts still works, and the Back button minimizes the app while it is locked.
- Telegram sign-in followed by "Connect Google" merges the two workspaces correctly.
- Settings → Data & Backup → "Delete all my data on this device" resets every slice.

---

## 3. Optional follow-up: split `src/lib/capacitor.ts`

`capacitor.ts` is 1,863 lines and forms a weakly connected community in the graph (cohesion 0.051). It holds the TypeScript interfaces and wrappers for every native plugin:
- CallLogSync
- AppNotifications
- BiometricAuth
- FileExport
- PhoneContacts
- HomeWidgetBridge
- FirebaseAuthentication
- StatusBar
- NativeThemeBars

Split it into `src/lib/native/<plugin>.ts`, keep `capacitor.ts` as a re-export barrel, and change no behaviour. Do this only after Task 2 Phase 1, so the two refactors don't conflict.

---

## 4. Do NOT "fix" these (they are expected)

- graphify warns about parse errors in 5 Gradle files (`android/app/build.gradle`, `android/build.gradle`, and the capacitor and cordova `.gradle` files). That is a limit of graphify's parser; the files are valid.
- graphify reports about 184 dangling edges, 34 self-loops and about 255 duplicate edges merged together. These are artefacts of how the graph was built, not bugs in the app.
- `src/components/SegmentedPillGroup.tsx` reports no symbols. It is a 5-line re-export that `SettingsTab.tsx` and `AppearanceCompactPanel.tsx` use. Keep it.
- A large diff to `graphify-out/graph.json` in a PR is expected, because the file is rewritten whole on every build.

---

## Reporting

At the end of each phase, report:
- what moved, and the line count of `CallsContext.tsx` before and after
- the test and build results, with output if anything failed
- re-render counts against the baseline (Phase 2 onward)
- any manual check you could not run, and why
