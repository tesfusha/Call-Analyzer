# Call Analyzer - ETH — Product & Engineering Roadmap

All 8 approved improvements and feature initiatives, organized into 4 focused phases so every Android and web release stays fast, uncluttered, and privacy-first.

---

## Phase 1 — Speed & Daily Triage *(Shipped in v1.0.9 Build 21)*

1. **Bundle, CSS & APK Speed Trim**
   - Strip legacy `.eot` (~1.09 MB) and `.woff` (~522 kB) Flaticon icon fonts from `dist/` and Android assets, keeping modern `.woff2` only.
   - Dynamically subset `@flaticon/flaticon-uicons` CSS at build time to only the `fi-rr-*` icons referenced in `src/` (~153 kB CSS trimmed).
   - Split React runtime (`vendor-react`) cleanly for better WebView/browser caching.
2. **Smarter Missed-Call Triage**
   - Group repeat unreturned missed calls per contact (`3 missed · Urgent`) and prioritize urgent repeats + VIPs first.
   - Surface historical call-pattern hints (`Usually talks 4m`, `Likely flash / quick ring`, `New caller`) so users know who genuinely needs a callback.
   - Dismissing a grouped missed contact cleanly dismisses all pending unreturned attempts for that contact.
3. **Unsaved Frequent Callers & One-Tap Quick-Tag**
   - Collapsible-by-default card inside **Contacts** listing unsaved numbers with 3+ calls.
   - One-tap quick-tag (`Client`, `Delivery`, `Spam`) or pre-filled **Save** into the saved contacts directory (works offline too).

---

## Phase 2 — Growth & Virality *(Shipped in v1.0.9 Build 21)*

4. **Monthly "Call Wrapped" Share Card (EN / አማርኛ)**
   - Privacy-safe Ethiopian month recap card (total calls, talk time, callback rate, longest streak) with zero phone numbers exposed and optional name masking.
   - One-tap share to Telegram, WhatsApp, and Instagram Stories.
5. **One-Tap Callback Quick-Reply**
   - Instant SMS, WhatsApp, and Telegram quick-reply templates in English & Amharic directly from missed calls (e.g., *"I'll call you back in 10 minutes"* / *"በ10 ደቂቃ ውስጥ እደውልልሃለሁ"*).

---

## Phase 3 — Carrier Money-Saver & Work Mode *(Shipped in v1.0.9 Build 21)*

6. **Smart Ethio Telecom (`09x`) & Safaricom (`07x`) Bundle Alerts**
   - Prefix-aware carrier split, one-tap Ethiopian Daily/Weekly/Monthly/Night voice package presets, and low-minute (<15%) / 24h expiry reminders.
7. **Work vs Personal SIM Mode**
   - Assign SIM roles (`SIM 1 = Personal`, `SIM 2 = Work` or business contact tags) with a collapsible Work Report view (business-hours answer rate, missed leads, monthly expense PDF).

---

## Phase 4 — Native Retention & Full Reach *(Shipped in v1.0.9 Build 21)*

8. **Native Android Home-Screen Widget**
   - Lightweight Kotlin `AppWidgetProvider` (`CallSummaryWidgetProvider` + `HomeWidgetBridgePlugin`) displaying Today's Ethiopian Date (EC), Unreturned Missed Calls count, and Remaining Voice Bundle minutes with zero caller PII stored or rendered.
   - Deep-links directly into Calendar, Reminders, and Usage tabs, with automatic Bright/Dark theme and English/Amharic parity plus one-tap **Add to Home Screen** pinning from Settings.
9. **Full English / አማርኛ App UI Language Toggle**
   - Settings- and onboarding-driven bilingual UI (`English` / `አማርኛ`) across bottom navigation, Welcome & Landing Heroes, Calls, Analytics, Usage, Settings, and the Android Home-Screen Widget while keeping Bright/Dark theme parity and zero Firestore schema changes.

---

## Phase 5 — Smart Contacts, Savings & Spam Guard *(Shipped in v1.0.10 Build 22)*

10. **Automatic Dual-SIM Call Detection & Modern Multi-Number Contacts**
    - Native Android OEM column probing, live `PhoneState` capture, and active SIM discovery without pill clutter in Contact views.
    - Full Add, Edit, Delete, and explicit Primary / Secondary phone ordering per contact with direct dialing from Saved Contacts.
11. **Smart Duplicate Contact Detector & One-Tap Merger**
    - Automatically flags duplicate contacts with carrier or slot suffixes (e.g., `"Abebe"` + `"Abebe SFC"`) and merges them into one Primary + Secondary profile while preserving notes, events, birthdays, and tags.
12. **Per-Contact Best Time to Call & 30-Day Airtime Savings Advisor**
    - Surfaces each contact's peak answer-rate time window and preferred carrier line (`Best on ETC` / `Best on SFC`).
    - Compares last-30-day outgoing minutes against Ethio Telecom & Safaricom voice packages in **Usage → Bundles** with 1-tap bundle tracking.
13. **Spam & Flash-Ring Guard**
    - Auto-excludes spam-tagged callers from **Unreturned Missed Calls** and **Work Report** missed leads, and adds a 1-tap **Hide Spam & Flash** toggle in **Calls → History**.
