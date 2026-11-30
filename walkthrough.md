# Security Summary

**Reviewed Files**: 18
**Issues Resolved**: 0

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Secrets & Environment Boundaries | `server.ts`, `.env.example`, `src/lib/firebase.ts` | Server API keys, Telegram bot tokens, and webhook secrets live in server-side `process.env` and are never embedded in client bundles. Client Firebase config uses only public project identifiers. |
| Google Sign-In & Session Validation | `src/lib/firebase.ts`, `src/components/AuthForm.tsx`, `android/app/src/main/java/com/callanalyzer/eth/auth/FirebaseAuthenticationPlugin.kt` | Web auth uses synchronous popup handoff and verified `/__/auth/handler` redirect recovery; Android native Google Sign-In validates ID tokens via Firebase Auth and resolves configured Web Client IDs. |
| Backend Auth & Webhook Verification | `server.ts`, `server/telegramBot.ts` | Admin and TTS routes require verified Firebase ID tokens (`Bearer` header), and the Telegram webhook enforces the secret token header before processing updates. |
| Screen Lock PIN & Brute-Force Protection | `src/lib/security.ts`, `src/components/AppLockOverlay.tsx`, `src/App.tsx` | 4-digit PINs are hashed client-side with PBKDF2-SHA256 (150,000 iterations, 16-byte random salt) using constant-time byte comparison, stored per-UID in IndexedDB (never synced to Firestore), and protected by persistent exponential lockout after 5 wrong tries. |
| Biometric Hardware & Pre-Render Lock Gate | `android/app/src/main/java/com/callanalyzer/eth/auth/BiometricAuthPlugin.kt`, `src/store/CallsContext.tsx`, `src/App.tsx` | Android biometrics rely on `AndroidKeyStore` AES-256-GCM keys and `BiometricPrompt`. The lock state hydrates from local IndexedDB before `AppShell` mounts, blocking access to call logs and contacts until unlocked. |
| Firestore Rules & PII Isolation | `firestore.rules`, `firebase-blueprint.json`, `src/lib/supportChat.ts` | Rules enforce verified ownership (`isVerifiedUser()`, `isOwner()`), admin role checks, strict `hasAll`/`hasOnly` field validation, `request.time` timestamp checks, and a global default-deny catch-all that blocks cloud storage of call logs, contacts, and schedules. |
| Telegram & UI Injection Safety | `server/telegramBot.ts`, `src/components/HelpSupportModal.tsx`, `src/components/AdminTab.tsx` | Dynamic text sent in Telegram HTML messages is escaped before formatting, and React components render user/broadcast strings through safe JSX bindings without raw HTML injection. |
| Release & Dependency Audit | `package.json`, `bun.lock` | `bun audit` found zero direct vulnerabilities in app or server code; 4 transitive advisories (`@grpc/grpc-js` unused in browser/REST paths, `glob`/`minimatch` in build/lint CLI tools only) pose no runtime exposure. |
