# Tasks: Red Panda Guide MVP Completion

**Input**: Design documents from `/specs/001-mvp-completion/` (plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md)

**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅, quickstart.md ✅

**Tests**: No unit-test framework is configured. Verification is the constitution's three CLI gates (`next build`, `tsc --noEmit`, `eslint .`) plus the manual smoke checks in quickstart.md and the spec's acceptance scenarios. No test-task phases are generated; every implementation phase ends with a "run the three gates" checkpoint.

**Organization**: Tasks are grouped by user story (P1→P6 from spec.md). Each story is independently testable per its acceptance scenarios.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (US1..US6)
- Exact file paths in every description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Wire the two external integrations (form backend, analytics) and the env-var plumbing before story work.

- [x] T001 Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` to a new `.env.example` at repo root (document the Get Matched form-backend endpoint; do not commit a real endpoint)
- [x] T002 [P] Add the cookieless analytics script tag to `src/app/layout.tsx` `<head>` (Plausible/Fathom/Umami — single `<script defer data-domain="redpandaguide.com" ...>`), env-gated so local builds without the var still pass (R2)
- [x] T003 [P] Create `public/og/` and `public/images/{cities,blog}/` directories if not present (asset destinations for US4)

**Checkpoint**: Setup done. Build still passes (`npm run build`).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: None truly blocking — the site is brownfield and builds cleanly. This phase is intentionally minimal; shared concerns (SEO metadata pattern, scroll-spy) are addressed within the stories that need them. Skip to user stories.

> No foundational tasks. The existing `ContentPage` component, `JsonLd` component, sitemap, robots, root layout metadata, and Get Matched form are all in place. User stories can begin immediately after Setup.

---

## Phase 3: User Story 1 — Read a Complete Guide Library (Priority: P1) 🎯 MVP

**Goal**: Author real content for the 10 "coming soon" placeholder pages and add JSON-LD to all content pages, so every navigation link renders a complete, honest guide (FR-001..006, FR-006a, FR-018; SC-001, SC-010).

**Independent Test**: Open every navigation link from the homepage. No page renders "coming soon" or "Detailed guide coming soon." Each completed page has prose + at least one structured element (table/timeline/callout/list) and ends with a CTA. A reader can name one concrete fact learned from each page.

### HSK Guide pages (5)

- [x] T004 [P] [US1] Author "What is HSK" guide in `src/app/(site)/learn-chinese/hsk-guide/what-is-hsk/page.tsx` — replace placeholder `<p>` with real content (HSK definition, purpose, who administers it, levels overview) using `ContentPage` + `CTABox`; add `openGraph.images` + `Article` + `BreadcrumbList` JSON-LD (R5, R7)
- [x] T005 [P] [US1] Author "HSK Levels Explained" guide in `src/app/(site)/learn-chinese/hsk-guide/hsk-levels-explained/page.tsx` — levels 1–6 table (vocab counts, exam structure, validity) via `DataTable`; real content + JSON-LD + OG
- [x] T006 [P] [US1] Author "How to Prepare" guide in `src/app/(site)/learn-chinese/hsk-guide/how-to-prepare/page.tsx` — study-plan steps via `StepWizard`/`Timeline`; real content + JSON-LD + OG
- [x] T007 [P] [US1] Author "HSK and Visas" guide in `src/app/(site)/learn-chinese/hsk-guide/hsk-and-visas/page.tsx` — how HSK level links to visa types/requirements; real content + JSON-LD + OG
- [x] T008 [P] [US1] Author "Career Opportunities" guide in `src/app/(site)/learn-chinese/hsk-guide/career-opportunities/page.tsx` — career outcomes by level; real content + JSON-LD + OG

### Study in China pages (5)

- [x] T009 [P] [US1] Author "Budget Guide" in `src/app/(site)/study-in-china/budget-guide/page.tsx` — budget table (ranges marked as estimates) via `DataTable`; real content + JSON-LD + OG
- [x] T010 [P] [US1] Author "How to Find a School" in `src/app/(site)/study-in-china/how-to-find-a-school/page.tsx` — school-finding steps via `StepWizard`; real content + JSON-LD + OG
- [x] T011 [P] [US1] Author "Immersion Advantage" in `src/app/(site)/study-in-china/immersion-advantage/page.tsx` — immersion benefits prose + `StatCallout`; real content + JSON-LD + OG
- [x] T012 [P] [US1] Author "Online vs in China" in `src/app/(site)/study-in-china/online-vs-in-china/page.tsx` — comparison table via `DataTable`; real content + JSON-LD + OG
- [x] T013 [P] [US1] Author "Tuition Costs" in `src/app/(site)/study-in-china/tuition-costs/page.tsx` — tuition ranges table (estimates marked) via `DataTable`; real content + JSON-LD + OG

### JSON-LD on existing content pages (no content changes)

- [x] T014 [P] [US1] Add `Article` + `BreadcrumbList` JSON-Ld to all 8 city guide pages in `src/app/(site)/cities/*/page.tsx` (reuse `JsonLd` component; author/publisher from `src/data/site.ts`) (R7)
- [x] T015 [P] [US1] Add `Article` + `BreadcrumbList` JSON-LD to the visa guide deep pages in `src/app/(site)/visa-guide/**/*.page.tsx` (X1/X2 sub-pages, physical exam, rejection, cover letter, extension) (R7)
- [x] T015a [US1] Content trust review — read each of the 10 authored pages and confirm no fabricated anecdotes, no invented statistics, no fake citations; confirm specific numbers are real/verifiable or clearly marked as estimates; confirm general factual claims (HSK levels, visa types) are accurate (FR-006, FR-006a, Constitution Principle II)

**Checkpoint**: Run `npm run build`, `npx tsc --noEmit`, `npm run lint` — all exit zero. Grep the build output / pages for "coming soon" — zero matches (SC-001). Each of the 10 pages has a CTA and structured element.

---

## Phase 4: User Story 2 — Get Matched to a School (Priority: P2)

**Goal**: Wire the existing Get Matched form to a third-party form backend, add the privacy note, add the retry-error path, and persist submissions so the thank-you page survives a reload (FR-007..012, FR-011a, FR-012a; SC-002).

**Independent Test**: Walk the full Get Matched flow — complete all steps, trigger a validation error, go back and change an earlier answer, submit (with a real `NEXT_PUBLIC_FORMSPREE_ENDPOINT`), confirm the success state and thank-you page, reload the thank-you page and confirm the submission persists. Without the env var, confirm the retry error appears and data is preserved.

- [x] T016 [US2] Implement `submitLead()` in `src/app/(site)/get-matched/page-client.tsx` — client-side `fetch` POST to `NEXT_PUBLIC_FORMSPREE_ENDPOINT` with `FormData` (name, email, goal, preference, details); `Accept: application/json` (per `contracts/form-backend-contract.md`, R1)
- [x] T017 [US2] Add success path in `src/app/(site)/get-matched/page-client.tsx` — on 2xx, route to `/get-matched/thank-you/` and persist the submitted JSON to `sessionStorage` under key `rpm_get_matched_submission` (FR-011)
- [x] T018 [US2] Add retry-error path in `src/app/(site)/get-matched/page-client.tsx` — on non-2xx or network error, show a friendly inline retry error (no silent success), preserve all entered data, re-enable submit (FR-011a)
- [x] T019 [US2] Add the one-line privacy note near the submit button in `src/app/(site)/get-matched/page-client.tsx` — "We use your answers only to suggest schools. We never sell your data." (FR-012a)
- [x] T020 [US2] Read the persisted submission in `src/app/(site)/get-matched/thank-you/page-client.tsx` — on mount, read `rpm_get_matched_submission` from `sessionStorage` and render the submission details; handle missing-key gracefully (FR-011, US2 scenario 4)
- [x] T021 [US2] Add ARIA live region announcements in `src/app/(site)/get-matched/page-client.tsx` for step changes, validation errors, and submission success/failure (FR-027, US5 scenario 3 — done here since it is form-specific)

**Checkpoint**: Run the three gates. Manually walk the full flow per the independent test above (with and without the endpoint env var).

---

## Phase 5: User Story 3 — Be Found via Search and Social (Priority: P3)

**Goal**: Every public page has a unique title, a 150–160 char unique description, a canonical, an OG image reference, and appropriate JSON-LD; sitemap and robots are correct (FR-013..018; SC-003, SC-004). JSON-LD on the 10 new pages and city/visa pages is done in US1 (T004..T015); this phase closes the remaining metadata gaps.

**Independent Test**: Inspect `<head>` on a sample across all five pillars — unique title, 150–160 char description, canonical, OG image reference, JSON-LD. Fetch `/sitemap.xml` — lists every public route. Fetch `/robots.txt` — allows all + references sitemap.

- [x] T022 [P] [US3] Audit and fix meta descriptions across all pages in `src/app/(site)/**/page.tsx` — ensure each `metadata.description` is 150–160 chars and unique (grep for duplicates); document the canonical-site URL as `https://redpandaguide.com` (FR-013, SC-003)
- [x] T023 [P] [US3] Add `openGraph.images` (1200×630) to every page's `metadata` in `src/app/(site)/**/page.tsx` referencing `/og/<route>.png` (the image files are generated in US4 — metadata can reference the path before the file exists; build will not break) (FR-015)
- [x] T024 [P] [US3] Verify `src/app/sitemap.ts` lists all public routes (54 routes already present); confirm `/get-matched/thank-you/` is intentionally excluded (not indexable). No changes expected unless a route was missed (FR-016, SC-004)
- [x] T025 [P] [US3] Verify `src/app/robots.ts` allows all + references `https://redpandaguide.com/sitemap.xml` (already correct — confirm only) (FR-017)

**Checkpoint**: Run the three gates. Inspect `<head>` on ~6 sample pages (one per pillar + homepage + get-matched). Fetch sitemap and robots.

> **Dependency note**: T023 references OG image paths that US4 (T029..T031) generates. The metadata is valid before the files exist (an OG reference to a not-yet-committed file does not break the build). Generate the OG image files in US4 before deploying.

---

## Phase 6: User Story 4 — Trust the Visual Identity (Priority: P4)

**Goal**: Generate AI hero/feature imagery for the homepage, 8 cities, and 4 blog articles; generate branded 1200×630 OG images; verify logo + favicon (FR-019, FR-019a, FR-020, FR-021, FR-022, FR-023; SC-005).

**Independent Test**: Open the homepage, a city guide, and a blog article — each displays on-brand illustrative imagery (not a gradient placeholder). Favicon visible in the tab. Logo + wordmark consistent in the header.

### Hero/feature imagery (AI-generated, atmospheric — R3)

- [ ] T026 [P] [US4] Generate homepage hero image → `public/images/hero-home.jpg` (atmospheric Chinese city street/campus/classroom scene; terra/warm palette; no identifiable specific landmarks; no text) and wire it into `src/app/(site)/page.tsx` `HeroHome` with descriptive alt text (FR-019, FR-019a)
- [ ] T027 [P] [US4] Generate 8 city hero images → `public/images/cities/{beijing,shanghai,guangzhou,shenzhen,chengdu,foshan,kunming,zhuhai}.jpg` (atmospheric, evoking each city; no fake landmarks) and wire each into the matching `src/app/(site)/cities/{slug}/page.tsx` hero with descriptive alt (FR-019, FR-019a)
- [ ] T028 [P] [US4] Generate 4 blog feature images → `public/images/blog/{cost-of-living-foshan,guangzhou-vs-chengdu,hsk-4-eight-months,what-i-wish-i-knew-x2-visa}.jpg` (atmospheric, on-brand) and wire each into the matching `src/app/(site)/blog/{slug}/page.tsx` header with descriptive alt (FR-020)

### OG images (branded templates — R4)

- [ ] T029 [P] [US4] Generate branded 1200×630 OG images → `public/og/*.png` (logo + wordmark + page title; one per pillar + homepage + get-matched + 8 cities + 4 blog articles, or a smaller reusable set with per-page titles baked in) (FR-015, SC-003)
- [x] T030 [US4] Verify the favicon `public/favicon.svg` is the simplified 学-stroke mark (32×32 legible); polish if needed (FR-022)
- [x] T031 [US4] Verify the logo `src/components/logo.tsx` renders the 学 mark + wordmark consistently in the header (`src/components/layout/header.tsx`); polish if needed (FR-021, FR-023)
- [ ] T031a [US4] AI imagery trust review — visually inspect each generated city/blog hero image and confirm it is atmospheric/illustrative and does NOT depict an identifiable specific real landmark inaccurately or pose as a documentary photo of an exact location; confirm any real landmark shown is accurate for that city (FR-019a, Constitution Principle II)

**Checkpoint**: Run the three gates (image imports must not break the build — use `next/image` or plain `<img>` with width/height per R9). Visually confirm homepage hero, one city hero, one blog feature image, favicon, logo.

---

## Phase 7: User Story 5 — Access the Site Regardless of Ability or Device (Priority: P5)

**Goal**: Keyboard nav, focus rings, touch targets, form labels, ARIA live regions, and `prefers-reduced-motion` all work across the site; scroll-spy TOC highlights the active section (FR-024..028; SC-006, SC-007).

**Independent Test**: Keyboard-navigate the homepage, a city guide, and the full Get Matched flow — every interactive element reachable with a visible 2px focus ring at 3px offset, logical tab order. Toggle `prefers-reduced-motion` — all animations suppressed. Run a screen-reader pass over the Get Matched form — step changes/errors/success announced.

- [x] T032 [P] [US5] Wire the scroll-spy TOC into `src/components/sections/content-page.tsx` (or confirm `src/components/ui/scroll-spy-toc.tsx` works) — IntersectionObserver sets the matching `tocItems` entry `active` when its `section[id]` intersects the viewport top; respect reduced-motion (no animated scroll) (R6)
- [x] T033 [P] [US5] Audit focus rings across `src/components/**` and `src/app/(site)/**` — every interactive element has a visible 2px outline at 3px offset on `:focus-visible`; fix any missing (FR-024)
- [x] T034 [P] [US5] Audit touch targets across `src/components/**` — every button/link/input hit area ≥ 44×44px; fix any undersized (FR-025)
- [x] T035 [P] [US5] Audit form labels in `src/app/(site)/get-matched/page-client.tsx` and any other forms — every input has a visible associated `<label>` (FR-026)
- [x] T036 [P] [US5] Verify `prefers-reduced-motion` across all Framer Motion components in `src/components/**` — confirm `MotionProvider` (`src/components/providers/motion-config.tsx`) suppresses/reduces motion when the media query matches; fix any animation that ignores it (FR-028, SC-007)
- [x] T037 [US5] Verify the skip-to-content link in `src/app/layout.tsx` works with keyboard nav (focusable, moves focus to `#main-content`)

**Checkpoint**: Run the three gates. Manual keyboard + reduced-motion + screen-reader pass per the independent test.

---

## Phase 8: User Story 6 — Ship a Clean, Fast, Static Build (Priority: P6)

**Goal**: The three CLI gates all pass on a clean checkout and the export is static with no request-time API calls (FR-029..033; SC-008, SC-009).

**Independent Test**: From a clean checkout, `next build` succeeds and emits a static export for all routes; `tsc --noEmit` exits zero; `eslint .` exits zero. No page makes a request-time API call.

- [x] T038 [US6] Run `npm run build` from a clean checkout and fix any errors (FR-029, FR-032 — confirm static export, no server runtime, no request-time API calls)
- [x] T039 [US6] Run `npx tsc --noEmit` and fix any type errors (FR-030)
- [x] T040 [US6] Run `npm run lint` (`npx eslint .`) and fix any lint errors (FR-031)
- [x] T041 [US6] Verify image optimization (FR-033) — confirm hero/feature images load and the largest content page hero+text loads on a throttled connection in under 3 seconds (SC-009); use `next/image` or optimized static assets per R9

**Checkpoint**: All three gates green. Static export confirmed.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Final sweep across all stories before the feature is marked done.

- [x] T042 [P] Remove the stale `tasks.md` at repo root (superseded by `specs/001-mvp-completion/tasks.md`) — or confirm it is intentional scratch content
- [x] T043 [P] Update `README.md` — replace the create-next-app boilerplate with a real project README (Red Panda Guide, what it is, how to run, the three verification gates) referencing `specs/001-mvp-completion/quickstart.md`
- [x] T044 Run the full quickstart.md smoke-check list (content sweep, Get Matched flow, SEO head inspection, a11y pass, asset render)
- [x] T045 Run `/speckit-analyze` (spec ↔ plan ↔ tasks consistency) and `/speckit-checklist` (acceptance checklist) — resolve every finding before marking the feature done (Constitution v1.1.0 Compliance Review)

**Checkpoint**: Feature ready for `/speckit-implement` or for review.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: None — skipped.
- **User Stories (Phases 3–8)**: All depend on Setup (Phase 1) only.
  - US1 (content) — independent; can start after Setup.
  - US2 (form) — independent; can start after Setup.
  - US3 (SEO metadata) — independent for descriptions/JSON-LD/sitemap/robots; T023 (OG references) is satisfied by US4's T029 (OG files), but the metadata is valid before the files exist.
  - US4 (visual assets) — independent; generates images US3 references.
  - US5 (a11y) — touches shared components; best after US1/US2 land so the a11y pass covers the final content + form.
  - US6 (build health) — final gate; run after all other stories.
- **Polish (Phase 9)**: After all stories.

### User Story Dependencies

- **US1 (P1)**: No dependencies on other stories.
- **US2 (P2)**: No dependencies on other stories.
- **US3 (P3)**: Soft dependency on US4 for OG image files (metadata can be written first).
- **US4 (P4)**: No dependencies.
- **US5 (P5)**: Recommended after US1 + US2 (sweep final content + form).
- **US6 (P6)**: After all stories — the shipping gate.

### Parallel Opportunities

- T004–T013 (10 content pages) are all `[P]` — fully parallel (different files).
- T014–T015 (JSON-LD on city/visa pages) are `[P]` with the content tasks.
- T026–T029 (image generation) are `[P]` (different files).
- T032–T036 (a11y audits) are `[P]` (different concerns/files).
- US1, US2, US4 can be worked in parallel by different implementers.

---

## Parallel Example: User Story 1

```bash
# Author all 10 placeholder pages in parallel (different files):
Task: "Author What is HSK in src/app/(site)/learn-chinese/hsk-guide/what-is-hsk/page.tsx"
Task: "Author HSK Levels Explained in src/app/(site)/learn-chinese/hsk-guide/hsk-levels-explained/page.tsx"
Task: "Author Budget Guide in src/app/(site)/study-in-china/budget-guide/page.tsx"
# ...7 more, all parallel
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Complete Phase 1: Setup (T001–T003).
2. Complete Phase 3: User Story 1 (T004–T015) — all 10 placeholder pages authored + JSON-LD on content pages.
3. **STOP and VALIDATE**: grep for "coming soon" (zero matches); run the three gates; read each new page.
4. Demo/ship the content-complete site.

### Incremental Delivery

1. Setup → 2. US1 (content) → validate → 3. US2 (form wired) → validate → 4. US4 (assets) → validate → 5. US3 (SEO sweep referencing assets) → validate → 6. US5 (a11y) → validate → 7. US6 (build gate) → 8. Polish + `/speckit-analyze` + `/speckit-checklist`.

Each story adds value without breaking previous stories.

---

## Notes

- `[P]` tasks = different files, no dependencies on incomplete tasks.
- `[Story]` label maps each task to its user story for traceability.
- Every phase ends with "run the three gates" (`next build`, `tsc --noEmit`, `eslint .`) — the constitution's testing standard.
- No unit-test tasks: verification is the three CLI gates + the manual smoke checks in `quickstart.md` and the spec's acceptance scenarios.
- Commit after each task or logical group. Stop at any checkpoint to validate the story independently.