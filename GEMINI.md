## graphify

This project has the Graphify skill installed at `.agents/skills/graphify/SKILL.md` and maintains a knowledge graph at `graphify-out/` with god nodes, community structure, and cross-file relationships.

Rules:
- When `graphify-out/graph.json` exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the `.md` need not be opened. These return a scoped subgraph, usually much smaller than `GRAPH_REPORT.md` or raw grep output.
- If `graphify-out/wiki/index.md` exists, use it for broad navigation instead of raw source browsing.
- Read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed `graphify-out/graph.json` is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## design-taste-frontend (Taste Skill)

The **Taste Skill** (`tasteskill 2.5.1`) is installed at `.agents/skills/design-taste-frontend/SKILL.md` (with bundled `references/`, `library/`, `assets/`, and verification `scripts/`).

- When building, designing, redesigning, restyling, polishing, or reviewing a landing page, marketing site, or frontend UI (or when the user asks to use Taste Skill), read `.agents/skills/design-taste-frontend/SKILL.md` first and follow its design rules, references, and browser verification scripts.

## Emil Kowalski Design Engineering Skills (`emilkowalski/skills`)

Installed in `.agents/skills/`: `emil-design-eng` (includes `ui-cheatsheet.md` & `performance-cheatsheet.md`), `animate`, `animation-performance`, `apple-design`, `choreograph`, `gestures`, `mobile-native`, `review-animations`, `improve-animations`, `break-ui`, `learn-taste`, and more. Applied live in the Admin Preview Lab as **Craft `v1.1.0`** (`src/preview/v110/`).

## Matt Pocock Engineering & Productivity Skills (`mattpocock/skills`)

Installed in `.agents/skills/`: `tdd`, `code-review`, `codebase-design`, `diagnosing-bugs`, `domain-modeling`, `grill-me`, `implement`, `implement-spec`, `improve-codebase-architecture`, `mp-prototype`, `research`, `to-spec`, `to-tickets`, `triage`, `writing-for-agents`, and more.

## Video ShotCraft (`Vincentwei1021/video-shotcraft`)

Installed at `.agents/skills/video-shotcraft/SKILL.md` (with 100+ shot recipe cards in `references/shots/` and `gallery/api/library.json`). Applied live in **Admin → Promo → Promo Video Studio** as **ShotCraft (5)** (`src/lib/promoShotCraftRenderer.ts`).

## Everything Claude Code Skills (`affaan-m/ECC`)

All 328 ECC skills are installed under `.agents/skills/<skill-name>/SKILL.md`. Key skills for this codebase include `react-patterns`, `react-performance`, `react-testing`, `typescript-patterns`, `vite-patterns`, `android-clean-architecture`, `kotlin-patterns`, `kotlin-coroutines-flows`, `kotlin-testing`, `accessibility`, `frontend-a11y`, `frontend-patterns`, `frontend-design-direction`, `motion-foundations`, `motion-patterns`, `motion-advanced`, `make-interfaces-feel-better`, `security-review`, `security-scan`, `web-perimeter-owasp-2025-audit`, `tdd-workflow`, `e2e-testing`, `verification-loop`, `coding-standards`, `error-handling`, `i18n-sync`, `seo`, `unified-notifications-ops`, and `ecc-guide`.

## Mobile Agent Testers (`pierridotite/mobile-agent-testers`)

Installed at `.agents/skills/mobile-agent-testers/SKILL.md` (with `references/AGENT_BRIEF.md`, `references/personas.json`, `references/briefs/`, and `references/docs/`). Use it when setting up parallel multi-persona Android/Capacitor (`com.callanalyzer.eth`) or iOS emulator AI testing on GitHub Actions or triaging encrypted test reports.

## Spec Kit (`github/spec-kit`)

Installed at `.agents/skills/spec-kit/SKILL.md` and `.agents/skills/speckit-*/SKILL.md` (mirrored in `.claude/skills/`) with shared `.specify/` templates, bash scripts, workflow config, and `.specify/memory/constitution.md`. Use `speckit-constitution`, `speckit-specify`, `speckit-clarify`, `speckit-plan`, `speckit-tasks`, `speckit-checklist`, `speckit-analyze`, `speckit-implement`, and `speckit-converge` for Spec-Driven Development.

## Firebase Agent Skills (`firebase/agent-skills`)

All 15 official Firebase skills (`firebase-basics`, `firebase-auth-basics`, `firebase-firestore`, `firestore-rules-creation`, `firebase-security-rules-auditor`, `firebase-hosting-basics`, `firebase-analytics`, `firebase-crashlytics`, `firebase-remote-config-basics`, etc.) are installed under `.agents/skills/<skill-name>/SKILL.md`.

## Vercel Agent Skills (`vercel-labs/agent-skills`)

All 9 Vercel skills (`vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-native-skills`, `vercel-optimize`, `web-design-guidelines`, etc.) are installed under `.agents/skills/<skill-name>/SKILL.md`.

## Google Cloud & Identity Skills (`google/skills`)

13 relevant Google Cloud, Identity, Gemini & Analytics skills (`cloud-run-basics`, `cloud-run-alert-configuration`, `cloud-build-basics`, `gcloud`, `sign-in-with-google-web`, `dpop-adoption`, `gemini-api`, `gemini-interactions-api`, `gemini-live-api`, `google-analytics-admin-api-basics`, `google-analytics-data-api-basics`, `finding-google-skills`, `retrieving-developer-knowledge`) are installed under `.agents/skills/<skill-name>/SKILL.md`.

## Remotion Skills (`remotion-dev/skills`)

All 14 Remotion skills (`remotion-best-practices`, `remotion-captions`, `remotion-elements`, `remotion-render`, `remotion-studio`, etc.) are installed under `.agents/skills/remotion-*/SKILL.md`.

## Obra Superpowers (`obra/superpowers`)

All 15 Superpowers skills (`brainstorming`, `writing-plans`, `executing-plans`, `systematic-debugging`, `test-driven-development`, `verification-before-completion`, etc.) are installed under `.agents/skills/<skill-name>/SKILL.md`.

## Playwright Browser Skill (`lackeyjb/playwright-skill`)

Installed at `.agents/skills/playwright-skill/SKILL.md` for Playwright E2E browser testing and UI verification.

## Higgsfield AI Promo & Creative Skills (`higgsfield-ai/skills`)

All 9 Higgsfield skills (`higgsfield-brandkit`, `higgsfield-faceless-video`, `higgsfield-generate`, `higgsfield-marketplace-cards`, `higgsfield-product-photoshoot`, `higgsfield-soul-id`, `higgsfield-video-explainer`, `higgsfield-websites`, and `higgsfield-youtube-thumbnail`) are installed under `.agents/skills/higgsfield-*/SKILL.md` for Promo assets, thumbnails, reels, and brand creatives.

## Marketing Skills (`coreyhaines31/marketingskills`)

All 53 marketing & promotion skills (`video`, `social`, `content-strategy`, `copywriting`, `copy-editing`, `ad-creative`, `ads`, `aso`, `launch`, `product-marketing`, `marketing-plan`, `marketing-ideas`, `marketing-psychology`, `influencer-marketing`, `community-marketing`, `referrals`, `sms`, `emails`, `ab-testing`, `analytics`, `cro`, `onboarding`, `seo-audit`, etc.) are installed under `.agents/skills/<skill-name>/SKILL.md`. Use them for promo scripts, launch strategy, TikTok/Reels/Telegram content creation, and conversion optimization.

