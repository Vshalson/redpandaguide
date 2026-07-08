# Research: Red Panda Guide MVP Completion

**Branch**: `001-mvp-completion` | **Date**: 2026-07-04

Phase 0 research consolidates the decisions made during `/speckit-clarify` and fills the remaining technical unknowns. Every entry follows: **Decision → Rationale → Alternatives considered**.

---

## R1. Get Matched lead destination — Form-backend service

**Decision**: Use Formspree (or equivalent third-party form backend) as the lead destination. The Get Matched form POSTs client-side to the Formspree endpoint; Formspree emails the team. Submissions are also persisted in `sessionStorage` so the thank-you page survives a reload.

**Rationale**: The constitution mandates no server runtime on our side (Principle V). A form-backend service keeps the site static while making leads actually reachable by the team — closing the gap between "form works" and "form is useful." Formspree is the most common static-site form backend; Getform and Netlify Forms are equally valid. The choice is interchangeable and does not affect the spec.

**Alternatives considered**:
- *Client-side only (sessionStorage)*: simplest, but the team never receives the lead — P2 delivers no revenue value. Rejected.
- *mailto: action*: static-friendly, but unreliable on mobile/webmail and loses structured data. Rejected.
- *Self-hosted backend/email*: violates Constitution Principle V (no server runtime). Rejected.

**Implementation notes**:
- Endpoint stored in an env var (e.g. `NEXT_PUBLIC_FORMSPREE_ENDPOINT`) so it is not hardcoded.
- On submit: `fetch(endpoint, { method: POST, body: formData, headers: { Accept: "application/json" } })`.
- Success (200/2xx) → route to thank-you, persist submission to `sessionStorage`.
- Failure (non-2xx or network error) → show retry error inline, preserve entered data (FR-011a). Never show a silent success.
- Spam protection: Formspree provides built-in spam filtering; optionally add a honeypot field.

---

## R2. Analytics — Privacy-friendly cookieless

**Decision**: Add Plausible (or Fathom/Umami) as a lightweight, cookieless, privacy-friendly analytics script loaded client-side via a single `<script>` tag in the root layout.

**Rationale**: The team needs traffic/content-performance signal without cookies, PII, or a consent banner (Constitution Principles II trust, III international-first). Plausible is cookieless, GDPR-friendly without consent, and a single ~1KB script. Fathom and Umami are equivalent. The constitution's no-runtime rule is preserved (the script is client-side and hosted by the analytics provider).

**Alternatives considered**:
- *No analytics*: zero privacy surface but the team flies blind. Rejected (user chose analytics).
- *Google Analytics 4*: requires cookies + consent banner, adds weight, privacy friction for an international audience — tension with trust principle. Rejected.

**Implementation notes**:
- Add `<script defer data-domain="redpandaguide.com" src="https://plausible.io/js/script.js"></script>` to `src/app/layout.tsx` `<head>`.
- Use an env var / config so the domain and src are not hardcoded in a way that blocks local build.
- No consent banner. No cookies. No PII.

---

## R3. Hero/feature imagery — AI-generated with trust guardrail

**Decision**: Generate all hero/feature imagery with an AI image model and commit the outputs as static assets under `public/images/{cities,blog}/` and a homepage hero. City imagery is atmospheric/illustrative (street, campus, classroom scenes) and must not depict identifiable specific real landmarks inaccurately or be presented as documentary photographs of exact locations (FR-019a).

**Rationale**: User chose AI-generated imagery for MVP feasibility. The trust guardrail (FR-019a) protects Constitution Principle II — AI images of specific cities can fabricate landmarks, which would mislead students and parents. Atmospheric/illustrative prompts avoid that risk.

**Alternatives considered**:
- *Licensed stock photography of real cities*: honors honesty with verifiable real photos, but user chose AI-generated. (Documented as the rejected alternative in the clarify session.)
- *Original/commissioned photography*: most authentic, but slow/costly — not MVP-feasible. Rejected.

**Implementation notes**:
- Use the harness `generate_image` tool. Prompts: atmospheric, on-brand (terra/warm palette), no specific identifiable landmarks, no text in images.
- One hero per city (8), one feature image per blog article (4), one homepage hero (1). ~13 images.
- Commit as optimized static assets (Next.js `<Image>` or plain `<img>` with width/height). Set descriptive `alt` text.
- Fallback: if an image fails to load, the page must still render (alt text + background color) — never a broken-image icon (edge case).

---

## R4. OG images — Pre-generated branded templates

**Decision**: Pre-generate static 1200×630 branded OG images committed under `public/og/`. They are brand templates (logo + wordmark + page title), not photographic. No dynamic OG image route (consistent with the no-runtime constraint).

**Rationale**: OG images are required for social sharing (FR-015/SC-003). A dynamic OG route would require a server runtime, violating Constitution Principle V. Pre-generated static assets keep the site static. A branded template (logo + wordmark + title) is sufficient for MVP and avoids the AI-landmark trust issue entirely.

**Alternatives considered**:
- *Dynamic `@vercel/og` route*: requires a runtime — violates Principle V. Rejected.
- *Reuse hero photos as OG*: city hero images are 16:9-ish, not 1200×630, and may not render title text. Branded templates are clearer for social. Rejected for MVP.

**Implementation notes**:
- Generate one branded 1200×630 PNG per public page (or a small set of pillar-level templates reused across sub-pages, with per-page title text baked in).
- Reference each in the page's `metadata.openGraph.images`.
- Aim for a sensible subset for MVP: one per pillar + one per city + one per blog article + homepage + get-matched. Refinement can come later.

---

## R5. Content authoring — Agent-authored from public knowledge

**Decision**: The 10 "coming soon" placeholder pages are authored from scratch from established public knowledge (HSK level structure, visa types, tuition/budget ranges, immersion benefits, school-finding process) in the constitution's voice. No fabricated personal anecdotes, no invented statistics, no fake citations. Specific numbers must be real and verifiable or clearly marked as estimates (FR-006a).

**Rationale**: User chose agent-authored from public knowledge. The no-fabrication guardrail protects Constitution Principle II (trust). The existing blog posts are first-person personal experience; the guide pages are factual/reference and should stay in that register.

**Alternatives considered**:
- *User-provided source material*: highest fidelity, but blocks the feature until delivered. Rejected (user chose agent-authored).
- *Agent draft + user review*: slower; review step added. Not chosen for MVP pacing.

**Implementation notes**:
- Each of the 10 pages uses the existing `ContentPage` component + relevant UI components (DataTable, Timeline, CTABox, StatCallout, etc.) to match the city/blog pages' structure.
- HSK pages: factual (levels 1–6, vocab counts, exam structure, validity, visa linkage, career outcomes). Verifiable from Hanban/public sources.
- Study-in-China pages: budget ranges (marked as estimates with ranges), school-finding steps, immersion advantages, online-vs-in-China comparison, tuition cost ranges.
- End each page with a CTABox guiding to a logical next step (FR-005).
- Add JSON-LD (Article or BreadcrumbList) to each (see R7).

---

## R6. Scroll-spy TOC — Intersection observer

**Decision**: The table-of-contents sidebar on content pages (currently static links in `ContentPage`) gets active-section highlighting via an IntersectionObserver. The existing `src/components/ui/scroll-spy-toc.tsx` component already exists — wire it in or confirm it works.

**Rationale**: The TOC sidebar currently renders static links with an `active` prop that is never updated. An IntersectionObserver tracking section headings is the standard lightweight, no-runtime approach. This closes a polish gap (tasks.md "Scroll Spy TOC") and improves navigation UX.

**Alternatives considered**:
- *Scroll event listener + manual offset math*: more brittle, more re-renders. IntersectionObserver is the modern standard. Rejected.
- *Leave static*: acceptable for MVP but misses the active-section affordance. Chosen to fix for polish.

**Implementation notes**:
- Observe each `section[id]` (or heading anchor) on the page; set the matching TOC item `active` when it intersects the viewport top region.
- Respect `prefers-reduced-motion` (no animated scroll, just state change).
- Degrade gracefully if JS disabled (static links still work — they're anchor links).

---

## R7. JSON-LD coverage — extend to all content pages

**Decision**: Add JSON-LD structured data to every content page that should have it. Currently: homepage (WebSite), blog (Article), FAQ (FAQPage). Extend to: city guides (Article + BreadcrumbList), visa/HSK/study-in-china guides (Article + BreadcrumbList). Use the existing `JsonLd` component.

**Rationale**: FR-018 requires JSON-LD appropriate to page type on city guides, blog articles, and FAQ. Currently only blog + FAQ + home have it. Extending coverage closes the SEO gap (SC-003) and improves search appearance (rich results).

**Alternatives considered**:
- *Only on blog/FAQ (status quo)*: leaves city/visa/HSK pages without structured data — fails FR-018. Rejected.

**Implementation notes**:
- Use `Article` for guide pages with a clear author/byline; `BreadcrumbList` for all nested pages (city/visa/HSK/study sub-pages).
- Reference the existing `site.author` from `src/data/site.ts` for `author`/`publisher`.
- Keep JSON-LD in the server component (it renders into static HTML — no runtime cost).

---

## R8. Get Matched form wiring — existing 351-line form

**Decision**: The Get Matched form (`src/app/(site)/get-matched/page-client.tsx`, 351 lines) already implements the multi-step flow, card-select inputs, validation (react-hook-form + zod), and step navigation. Wire the submit handler to the form-backend POST (R1), add the one-line privacy note near the submit button (FR-012a), and add the retry-error path (FR-011a). Persist submission to `sessionStorage` on success.

**Rationale**: The form is already substantially built — do not rebuild it. The gaps are the destination (form-backend), the privacy note, and the failure path. This is the minimal correct change.

**Alternatives considered**:
- *Rewrite the form*: unnecessary, destroys working code. Rejected.

**Implementation notes**:
- Keep react-hook-form + zod validation intact.
- Add `submitLead()` that POSTs to the Formspree endpoint, handles 2xx → success, non-2xx/network → retry error.
- Persist the successful submission JSON to `sessionStorage` under a stable key; the thank-you page reads it.
- Add the privacy note line near the submit button.

---

## R9. Image optimization — Next.js Image, static export

**Decision**: Use Next.js `<Image>` for hero/feature images where possible (automatic optimization + lazy load), or plain `<img>` with explicit width/height if `<Image>` static-export configuration fights the build. Ensure all images have descriptive `alt` text.

**Rationale**: Constitution Testing/Performance standards + FR-033. Static export supports `<Image>` with `unoptimized` or remote patterns; for committed local static assets, `<Image>` works. SC-009 (<3s on throttled connection) depends on optimized images.

**Alternatives considered**:
- *Plain `<img>` everywhere*: simpler but loses optimization/lazy-load. Fallback if `<Image>` causes static-export issues.

**Implementation notes**:
- Configure `next.config.ts` `images` if needed for the static export.
- Verify the build still passes after adding images (FR-029).

---

## R10. Accessibility & polish sweep

**Decision**: A focused a11y/polish pass across all pages: verify focus rings (2px/3px offset), touch targets (≥44×44px), form labels, ARIA live regions on the Get Matched form (step changes, errors, success), and `prefers-reduced-motion` across all Framer Motion components (the `MotionProvider` already respects it — verify each animation).

**Rationale**: FR-024..028 + SC-006/007. The constitution makes a11y a non-negotiable standard. Much is already in place (skip link in layout, MotionProvider); the pass verifies and closes gaps.

**Alternatives considered**: none — a11y is required.

**Implementation notes**:
- Manual keyboard pass on homepage, a city guide, a blog article, and the full Get Matched flow.
- Toggle `prefers-reduced-motion` in DevTools and re-check animations.
- Verify the Get Matched form announces step changes/errors/success via `aria-live`.
- Fix any missing focus rings, undersized touch targets, or unlabeled inputs.

---

## Summary of resolved unknowns

All `NEEDS CLARIFICATION` markers from the spec were resolved during `/speckit-clarify` (zero markers remain). The technical unknowns above (R1–R10) are decisions, not open questions. No further research tasks are blocked; the plan is ready for Phase 1 design and `/speckit-tasks`.