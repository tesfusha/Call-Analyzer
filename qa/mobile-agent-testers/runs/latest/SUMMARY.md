# Career Hub — Complete 5-Persona Mobile Agent QA Summary

- **App**: Call Analyzer - ETH (`com.callanalyzer.eth`)
- **Feature Under Test**: Ethiopian Talent Hub — **All Career Features End-to-End**
- **Personas Config**: `qa/mobile-agent-testers/career-personas.json`
- **Agent Brief**: `qa/mobile-agent-testers/CAREER_AGENT_BRIEF.md`
- **Saved Next-Feature Roadmap**: `docs/CAREER_ROADMAP.md`
- **Coverage**: Live end-to-end headless mobile testing across all 5 personas (header `Messages` left / `Create & Edit Profile` right placement, 2-per-row & 1-per-row cards, search & smart filters, localized Amharic categories, Profile Detail + Star Rating submission, 4-step Create Profile wizard + Photo Crop & Resize + category-aware `Illustrator` skill autocomplete, and real-time incoming/outgoing Career Chat) + automated unit/i18n test suite (`npm test`).

---

## Persona Matrix & Results (All 5 Pass End-to-End)

| Persona | Viewport / Profile | Header Placement | 2-Col / 1-Col Cards | Detail + Rating | 4-Step Wizard + Crop + Skills | Career Chat (In/Out) | Overflow | Status |
|---|---|---|---|---|---|---|---|---|
| **Dawit** (`dawit`) | `360×740` Dark EN `1.0x` | Pass | Pass | Pass | Pass | Pass | `0px` | **PASS** |
| **Selam** (`selam`) | `412×915` Light AM `1.0x` | Pass | Pass | Pass | Pass | Pass | `0px` | **PASS** |
| **Grace** (`grace`) | `375×667` Light EN `1.5x` | Pass | Pass | Pass | Pass | Pass | `0px` | **PASS** |
| **Hanna** (`hanna`) | `390×844` Dark EN `1.0x` | Pass | Pass | Pass | Pass | Pass | `0px` | **PASS** |
| **Lucia** (`lucia`) | `820×1180` Light EN `1.0x` | Pass | Pass | Pass | Pass | Pass | `0px` | **PASS** |

---

## All Real Bugs Caught & Solved

1. **[CRITICAL — Auth Lifecycle]** Firestore profile listener stayed dead after signing in from Guest mode:
   - *Cause*: `subscribePublishedCareerProfiles` ran once in `useEffect(..., [])` even while unauthenticated, failing with `permission-denied` and never re-subscribing after sign-in.
   - *Fix*: Wired `useEffect` reactively to `[authUser, isGuest, isVerifiedSignedIn]` so live Firestore listeners only attach for verified signed-in users, while Guest Preview (`isGuest`) uses strictly in-memory ephemeral demo data (`src/lib/careerGuestDemo.ts`) that clears automatically upon sign-in.
2. **[CRITICAL — 4-Step Wizard]** Clicking `Skip / Next` on Step 3 prematurely submitted & closed the wizard before Step 4 (`Contacts & Publish`):
   - *Cause*: Both `!isLastStep` (`type="button"`) and `isLastStep` (`type="submit"`) rendered `<button>` in the same tree slot without distinct React `key` props, causing React to mutate `type="button"` to `type="submit"` mid-click and immediately trigger form `onSubmit`.
   - *Fix*: Assigned distinct keys (`key="wizard-next-btn"` and `key="wizard-submit-btn"`) so Step 4 always displays cleanly for review & publishing.
3. **[HIGH — Accessibility `grace` @ 1.5x]** `2 per row / 1 per row` layout toggle overflowed outside viewport:
   - *Fix*: Added `flex-wrap min-w-0` to the Saved / Sort / Layout toolbar containers in `src/components/CareerTab.tsx`.
4. **[HIGH — Accessibility `grace` @ 1.5x]** Bookmark icon poked past the right border of 2-column profile cards & Step 2 skill `Add` button pushed off-screen:
   - *Fix*: Added `overflow-hidden` + `flex-wrap` to the 2-column card header row and `min-w-0` to the Step 2 skill input (`flex-1 min-w-0`).
5. **[MEDIUM — Accessibility `grace` @ 1.5x]** Narrow `CustomSelect` triggers clipped `"Addis Ababa"` / `"Any Availability"`:
   - *Fix*: Widened trigger cap to `max-w-[min(100%,220px)] sm:max-w-[min(100%,240px)]` in `src/components/CustomSelect.tsx`.
6. **[MEDIUM — Localization `selam` AM]** Career category pills stayed in English in Amharic mode:
   - *Fix*: Added full EN/AM category translations (`career.cat*`) in `src/lib/i18n.ts` and localized display across pills, cards, editor, and detail modal while keeping canonical English values in Firestore.
7. **[MEDIUM — Mobile/A11y Polish]**
   - Added `onClick` alongside `onMouseDown` `preventDefault()` on skill autocomplete suggestions for keyboard/touch reliability.
   - Stacked icon above label in the 4-step wizard bar on narrow phones so `Identity`, `About`, `Experience`, `Publish` read cleanly instead of truncating to `Iden...` / `Exp...` / `Publ...`.
   - Added `aria-label` on Detail modal close & star rating buttons and `flex-wrap` on stats, contact chips, and rating headers.
