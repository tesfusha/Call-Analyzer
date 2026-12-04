# Career Feature QA Brief — Call Analyzer - ETH (`com.callanalyzer.eth`)

Mission: test the **Career Hub (Ethiopian Talent Hub)** end-to-end as your assigned persona from `career-personas.json`.

## App & Environment
- Capacitor Android package: `com.callanalyzer.eth`
- Entry flow: Tap **Try Guest Preview** on onboarding (or sign in with test account `success+<persona>@simulator.amazonses.com`), then open the **Career** tab from the bottom navigation bar.

## Career Features to Verify
1. **Header Banner Placement**: Confirm `Messages` sits on the left corner and `Create Profile` / `Edit Profile` sits on the right corner without clipping or wrapping.
2. **2-Profiles-Per-Row Grid & Toggle**: Verify default 2-per-row layout on phones (and 3-per-row on tablet/desktop), clean truncation of names/titles/cities/skills, and switching between `2 per row` and `1 per row`.
3. **Search, Category & Smart Filters**: Test horizontal category scroll, search input, City dropdown, Work Mode dropdown, Availability dropdown, `Saved` bookmark filter, and `Clear` button.
4. **Profile Wizard (when signed in)**:
   - Step 1: Identity, Ethiopian city quick chips, Availability, Work Mode, and **Upload Photo -> Crop & Resize** (`180px / 240px / 320px`).
   - Step 2: Bio, **Category-Aware Skill Autocomplete** (e.g., typing `ill` suggests `Illustrator`), quick skill chips, and Portfolio links.
   - Step 3: Optional Experience entries.
   - Step 4: Public contacts, Live Card Preview, and Publish toggle.
5. **Career Chat**: Open **Messages** from header or **Send Message** from a profile card, inspect `All / Incoming / Outgoing` filters, verify incoming (left) and outgoing (right) chat bubbles, read receipts, and composer safe-area spacing.
6. **Bilingual & Accessibility Checks**: Check Amharic (`አማርኛ`) text fit, dark/light mode contrast, large font scaling (`1.5x–2.0x`), touch targets (`>= 40px`), and zero horizontal page overflow (`scrollWidth <= innerWidth`).

## Output Format
Write per-persona screenshots and findings to `qa/mobile-agent-testers/runs/latest/<persona>/` and aggregate into `qa/mobile-agent-testers/runs/latest/SUMMARY.md`.
