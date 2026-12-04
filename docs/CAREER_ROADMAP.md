# Career Hub — Next Features Roadmap

Saved backlog for upcoming **Ethiopian Talent Hub** (`src/components/CareerTab.tsx`) enhancements so we can pick them up in future iterations.

## Planned Next Features

### 1. Rate / Starting Price (ETB)
- Optional rate field on `CareerProfile` (`rateAmount`, `rateUnit`: `'hourly' | 'project' | 'monthly' | 'negotiable'`).
- Display concise ETB pricing badge on profile cards and detail view (e.g., `From 5,000 ETB / project` or `Negotiable`).
- Add budget filter option in the Career directory search bar.
- Update `firebase-blueprint.json`, `firestore.rules`, and EN/AM `src/lib/i18n.ts`.

### 2. Job / Gig Board ("Post a Job / Hire")
- Lightweight sub-tab inside Career Hub: **Talent Directory** | **Jobs & Gigs**.
- Verified users can post freelance gigs or full-time openings (title, category, city, work mode, budget ETB, description, deadline).
- Professionals can apply or ask questions with one tap directly into **Career Chat** (`CareerChatModal`).
- Strict Firestore security rules with owner-only edit/delete and bounded payloads.

### 3. Portfolio Image Gallery
- Allow professionals to upload 2–3 cropped sample work thumbnails directly in Step 2 of the Profile Wizard (reusing `CareerPhotoCropModal`).
- Display an interactive thumbnail strip & lightbox preview inside `CareerProfileDetailModal`.
- Enforce strict compressed JPEG size limits so total document size stays well under Firestore limits.

### 4. Languages & Years of Experience
- Add structured `languages` (e.g., `Amharic`, `English`, `Afaan Oromoo`, `Tigrigna`, `Somali`) and `yearsExperience` (`< 1 yr`, `1–3 yrs`, `3–5 yrs`, `5+ yrs`) fields.
- Render clean metadata badges on cards and enable filtering by language/experience level.

### 5. Shareable Digital Business Card & QR Code
- Generate a clean Ethiopian Talent Hub profile card PNG (canvas-rendered with photo, name, title, verified badge, rating, top skills, and QR code linking to the profile).
- One-tap **Download Card** or **Share** to Telegram, WhatsApp, and LinkedIn.

## Completed Milestones
- 4-step section-by-section Profile Wizard (`Identity -> About -> Experience -> Publish`) with live card preview.
- Interactive profile photo crop & resize (`180px`, `240px`, `320px`).
- Category-aware skill autocomplete (`Illustrator`, `React`, `AutoCAD`, etc.) + quick-pick chips.
- Two-profiles-per-row mobile directory grid with `2 per row` / `1 per row` toggle.
- Availability status, work mode, Ethiopian city filters, saved shortlist, profile strength meter, and admin verification toggle.
- Real-time Career Chat (incoming & outgoing messages grouped by conversation with read receipts and All/Incoming/Outgoing filters).
- Full English & Amharic bilingual UI (`src/lib/i18n.ts`).
