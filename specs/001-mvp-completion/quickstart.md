# Quickstart: Red Panda Guide MVP Completion

**Branch**: `001-mvp-completion` | **Date**: 2026-07-04

## Prerequisites

- Node.js (version satisfying Next.js 16.2.4 — Node 18.18+ / 20+)
- npm (lockfile is `package-lock.json`)

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
# open http://localhost:3000
```

## Verification gates (Constitution Testing standard — must all pass)

```bash
# 1. Type-check (zero errors)
npx tsc --noEmit

# 2. Lint (zero errors)
npm run lint
# or: npx eslint .

# 3. Production build (static export succeeds, 58 routes pre-rendered)
npm run build
```

All three MUST exit zero before any work is considered done (FR-029/030/031, SC-008, Constitution v1.1.0 Testing).

## Build output

`next build` emits a static export (Next.js `output: "export"` is set in `next.config.ts`). The output is pre-rendered HTML for all routes — no server runtime, no request-time API calls (Constitution Principle V).

## Environment variables

- `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — the Formspree (or equivalent) POST endpoint for the Get Matched form. **Required for the form to submit successfully.** Without it, the form still renders and validates but the POST will fail (the retry error path must handle this gracefully).
- Analytics (Plausible) domain/src — configured in `src/app/layout.tsx`; can be env-gated if needed.

Copy `.env.example` (to be created) or set these in your shell before `npm run build` if you want the form wired to a live endpoint. For local development without a real endpoint, the form's retry-error path is the expected behavior.

## Manual smoke checks (per spec acceptance scenarios)

- **Content**: open every navigation link; no page shows "coming soon" (SC-001).
- **Get Matched**: complete all steps, trigger a validation error, go back and change an earlier answer, submit, confirm success; reload thank-you and confirm submission persists (US2).
- **SEO**: inspect `<head>` on a sample of pages — unique title, 150–160 char description, canonical, OG image, JSON-LD (US3).
- **A11y**: keyboard-navigate homepage + a city guide + the Get Matched flow; toggle `prefers-reduced-motion` and re-check animations (US5).
- **Assets**: homepage hero, a city hero, a blog feature image render real imagery; favicon + logo render (US4).

## Project layout (key paths)

- Pages: `src/app/(site)/...`
- Components: `src/components/{sections,ui,layout,providers}/`
- Data: `src/data/{site,navigation,faqs}.ts`
- Static assets: `public/{images/{cities,blog},og}/`
- Spec/plan/tasks: `specs/001-mvp-completion/`
- Constitution: `.specify/memory/constitution.md`