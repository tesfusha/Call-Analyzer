## graphify

This project has a knowledge graph skill installed at `.agents/skills/graphify/SKILL.md` (and `.claude/skills/graphify/SKILL.md` for Claude Code) with god nodes, community structure, and cross-file relationships at `graphify-out/`.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:
- When `graphify-out/graph.json` exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the `.md` need not be opened. These return a scoped subgraph, usually much smaller than `GRAPH_REPORT.md` or raw grep output.
- Dirty `graphify-out/` files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If `graphify-out/wiki/index.md` exists, use it for broad navigation instead of raw source browsing.
- Read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed `graphify-out/graph.json` is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## design-taste-frontend (Taste Skill)

The **Taste Skill** (`tasteskill 2.5.1`) is installed at `.agents/skills/design-taste-frontend/SKILL.md` (with bundled `references/`, `library/`, `assets/`, and verification `scripts/`).

- When building, designing, redesigning, restyling, polishing, or reviewing a landing page, marketing site, or frontend UI (or when the user invokes `/design-taste-frontend` / asks to use Taste Skill), read `.agents/skills/design-taste-frontend/SKILL.md` first and follow its design rules, references, and browser verification scripts (requires Node 22+ and Chrome/Edge/Chromium locally).

## Emil Kowalski Design Engineering Skills (`emilkowalski/skills`)

Installed directly under `.agents/skills/`: `emil-design-eng` (with `ui-cheatsheet.md` & `performance-cheatsheet.md`), `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`, `apple-design`, `ask-emil`, `ask-sonner`, `break-ui`, `choreograph`, `find-animation-opportunities`, `gestures`, `improve-animations`, `learn-taste`, `mobile-native`, `pick-ui-library`, `prototype`, `remove-animations`, `review-animations`, and `write-swift`.

- Applied live in the Admin Preview Lab as **Craft `v1.1.0`** (`src/preview/v110/`).
- When building or refining animations, micro-interactions, drawers/sheets, or mobile-native touch physics, read the matching `.agents/skills/<skill>/SKILL.md` first.

## Matt Pocock Engineering & Productivity Skills (`mattpocock/skills`)

Installed directly under `.agents/skills/`: `ask-matt`, `codebase-design`, `code-review`, `diagnosing-bugs`, `domain-modeling`, `grill-me`, `grill-with-docs`, `grilling`, `handoff`, `implement`, `implement-spec`, `improve-codebase-architecture`, `mp-prototype`, `pr`, `research`, `retro`, `setup-matt-pocock-skills`, `tdd`, `teach`, `to-questionnaire`, `to-spec`, `to-tickets`, `triage`, `wait-what`, `wayfinder`, `wizard`, `writing-for-agents`, `git-guardrails-claude-code`, `migrate-to-shoehorn`, `scaffold-exercises`, and `setup-pre-commit`.

## Video ShotCraft (`Vincentwei1021/video-shotcraft`)

Installed at `.agents/skills/video-shotcraft/SKILL.md` (with 100+ shot recipe cards under `references/shots/` and `gallery/api/library.json`).

- Applied live inside **Admin → Promo → Promo Video Studio** under **ShotCraft (5)** (`src/lib/promoShotCraftRenderer.ts`), implementing `spotlight-hero-card`, `deck-deal-flyin`, `gauge-readout-moves`, `crash-zoom-punch`, and `logo-shrink-wordmark-lockup`.
- When creating or refining promotional motion reels, camera moves, or Remotion promos, read `.agents/skills/video-shotcraft/SKILL.md` and the matching card under `references/shots/` first.

## Everything Claude Code Skills (`affaan-m/ECC`)

All 328 ECC skills are installed under `.agents/skills/<skill-name>/SKILL.md` (alongside existing project skills).

- High-value skills for **Call Analyzer - ETH**: `react-patterns`, `react-performance`, `react-testing`, `typescript-patterns`, `vite-patterns`, `android-clean-architecture`, `kotlin-patterns`, `kotlin-coroutines-flows`, `kotlin-testing`, `accessibility`, `frontend-a11y`, `frontend-patterns`, `frontend-design-direction`, `motion-foundations`, `motion-patterns`, `motion-advanced`, `make-interfaces-feel-better`, `security-review`, `security-scan`, `web-perimeter-owasp-2025-audit`, `tdd-workflow`, `e2e-testing`, `verification-loop`, `coding-standards`, `error-handling`, `i18n-sync`, `seo`, `unified-notifications-ops`, `git-workflow`, `search-first`, `strategic-compact`, and `ecc-guide`.
- When working on architecture, security audits, React/Vite performance, Android/Kotlin plugins, accessibility, or verification loops, read the matching `.agents/skills/<skill>/SKILL.md` first.

## Mobile Agent Testers (`pierridotite/mobile-agent-testers`)

Installed at `.agents/skills/mobile-agent-testers/SKILL.md` (with bundled `references/AGENT_BRIEF.md`, `references/personas.json`, `references/briefs/`, and `references/docs/`).

- Supports parallel headless AI testers on GitHub Actions for Android emulators and iOS Simulators across 20 device/locale/accessibility personas (including Capacitor apps like `com.callanalyzer.eth`) with encrypted reports and screenshots.
- When setting up automated mobile QA, multi-persona Android/Capacitor emulator testing, or triaging agent test runs, read `.agents/skills/mobile-agent-testers/SKILL.md` first.

## Spec Kit (`github/spec-kit`)

Installed under `.agents/skills/spec-kit/SKILL.md` and `.agents/skills/speckit-*/SKILL.md` (mirrored under `.claude/skills/`) with project templates, scripts, and constitution scaffolding in `.specify/`:

- Workflow skills: `speckit-constitution`, `speckit-specify`, `speckit-clarify`, `speckit-plan`, `speckit-tasks`, `speckit-checklist`, `speckit-analyze`, `speckit-implement`, and `speckit-converge` (plus umbrella `spec-kit`).
- When running Spec-Driven Development (`/speckit-*`), writing formal feature specs under `specs/`, or checking `.specify/memory/constitution.md`, read `.agents/skills/spec-kit/SKILL.md` or the matching `.agents/skills/speckit-<phase>/SKILL.md` first.

## Firebase Agent Skills (`firebase/agent-skills`)

All 15 official Firebase skills are installed under `.agents/skills/<skill-name>/SKILL.md`: `firebase-basics`, `firebase-auth-basics`, `firebase-firestore`, `firestore-rules-creation`, `firebase-security-rules-auditor`, `firebase-hosting-basics`, `firebase-app-hosting-basics`, `firebase-analytics`, `firebase-crashlytics`, `firebase-remote-config-basics`, `firebase-data-connect`, `firebase-ai-logic-basics`, `firebase-ssr`, `extension-to-functions-codebase`, and `xcode-project-setup`.

- Read the matching `.agents/skills/firebase-*/SKILL.md` when authoring or auditing `firestore.rules`, Auth flows, Firestore queries, Analytics, or Firebase Hosting.

## Vercel Agent Skills (`vercel-labs/agent-skills`)

All 9 Vercel engineering skills are installed under `.agents/skills/<skill-name>/SKILL.md`: `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-native-skills`, `vercel-react-view-transitions`, `vercel-optimize`, `web-design-guidelines`, `writing-guidelines`, `deploy-to-vercel`, and `vercel-cli-with-tokens`.

- Read `.agents/skills/vercel-react-best-practices/SKILL.md` and `vercel-composition-patterns/SKILL.md` when optimizing React rendering, bundle size, and component architecture.

## Google Cloud & Identity Skills (`google/skills`)

13 stack-relevant Google skills are installed under `.agents/skills/<skill-name>/SKILL.md`: `cloud-run-basics`, `cloud-run-alert-configuration`, `cloud-build-basics`, `gcloud`, `sign-in-with-google-web`, `dpop-adoption`, `gemini-api`, `gemini-interactions-api`, `gemini-live-api`, `google-analytics-admin-api-basics`, `google-analytics-data-api-basics`, `finding-google-skills`, and `retrieving-developer-knowledge`.

- Read the matching skill when deploying `server.ts` to Cloud Run, troubleshooting Google Sign-In/OAuth, or looking up official Google developer docs.

## Remotion Skills (`remotion-dev/skills`)

All 14 Remotion skills are installed under `.agents/skills/remotion-*/SKILL.md`: `remotion-best-practices`, `remotion-captions`, `remotion-create`, `remotion-docs`, `remotion-elements`, `remotion-interactivity`, `remotion-license`, `remotion-maps`, `remotion-markup`, `remotion-multimedia`, `remotion-render`, `remotion-saas`, `remotion-studio`, and `remotion-upgrade`.

## Obra Superpowers (`obra/superpowers`)

All 15 Superpowers workflow skills are installed under `.agents/skills/<skill-name>/SKILL.md`: `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `systematic-debugging`, `test-driven-development`, `requesting-code-review`, `receiving-code-review`, `verification-before-completion`, `finishing-a-development-branch`, `using-git-worktrees`, `using-superpowers`, `diagnosing-superpowers`, and `writing-skills`.

## Playwright Browser Skill (`lackeyjb/playwright-skill`)

Installed at `.agents/skills/playwright-skill/SKILL.md` for end-to-end Playwright browser automation, login/sync flow checks, and responsive UI verification.

## Higgsfield AI Promo & Creative Skills (`higgsfield-ai/skills`)

All 9 Higgsfield skills are installed under `.agents/skills/higgsfield-*/SKILL.md`: `higgsfield-brandkit`, `higgsfield-faceless-video`, `higgsfield-generate`, `higgsfield-marketplace-cards`, `higgsfield-product-photoshoot`, `higgsfield-soul-id`, `higgsfield-video-explainer`, `higgsfield-websites`, and `higgsfield-youtube-thumbnail`.

- Use alongside `video-shotcraft` and `remotion-*` when creating promo reels, thumbnails, brand kits, or social/product creatives for **Admin → Promo**.

## Marketing Skills (`coreyhaines31/marketingskills`)

All 53 marketing skills are installed under `.agents/skills/<skill-name>/SKILL.md`, covering content creation, video, social distribution, app launches, copywriting, and growth:

- **Content, Video & Social Promotion:** `video`, `social`, `content-strategy`, `copywriting`, `copy-editing`, `ad-creative`, `ads`, `image`, `short` / hooks, `influencer-marketing`, `community-marketing`, `co-marketing`, `emails`, `sms`, `events`, and `public-relations`.
- **Launches, App Store & Positioning:** `launch`, `aso` (App Store / Play Store Optimization), `product-marketing`, `marketing-plan`, `marketing-ideas`, `marketing-psychology`, `marketing-council`, `marketing-loops`, `offers`, `competitors`, `competitor-profiling`, `customer-research`, and `referrals`.
- **Funnel, Conversion & Analytics:** `ab-testing`, `analytics`, `attribution`, `conversion-tracking`, `cro`, `onboarding`, `paywalls`, `popups`, `pricing`, `signup`, `churn-prevention`, `ai-seo`, `seo-audit`, `programmatic-seo`, `site-architecture`, `schema`, `link-building`, `directory-submissions`, `free-tools`, `lead-magnets`, `cold-email`, `prospecting`, `revops`, `sales-enablement`, and `reverse-engineer-marketing`.
- When planning campaigns, writing TikTok/Reels/Telegram promo scripts, optimizing **Call Analyzer - ETH** store/channel copy, or designing launches inside **Admin → Promo**, read the matching `.agents/skills/<skill>/SKILL.md` first.

