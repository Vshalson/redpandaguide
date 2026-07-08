# Implementation Plan: Red Panda Guide MVP Completion

**Branch**: `001-mvp-completion` | **Date**: 2026-07-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-mvp-completion/spec.md`

## Summary

Complete the Red Panda Guide MVP — a statically-exported Next.js 16 site helping international students decide where to study Chinese in China. The site is already substantially built (build passes, 58 routes, all shared UI components exist, Get Matched form implemented, 8 city guides + 4 blog posts + visa deep pages + FAQ have real content). The remaining work: author real content for 10 "coming soon" placeholder pages (5 HSK Guide + 5 Study in China), wire the Get Matched form to a third-party form-backend service with a privacy note and retry error, add cookieless analytics, generate AI hero/feature imagery and branded OG images, close SEO gaps (JSON-LD on all content pages, OG image references, sitemap already complete), and verify a11y/polish (reduced-motion, focus rings, scroll-spy TOC). Technical approach is fixed by the constitution: Next.js 16 static export, React 19, TypeScript strict, Tailwind v4, Framer Motion, no server runtime, no request-time API calls.

## Technical Context

**Language/Version**: TypeScript (strict), React 19, Next.js 16.2.4

**Primary Dependencies**: next 16.2.4, react 19.2.4, framer-motion 12, tailwindcss v4 (@tailwindcss/postcss), react-hook-form 7 + @hookform/resolvers 5 + zod 4 (Get Matched validation), lucide-react (icons), clsx + tailwind-merge (cn util). Dev: eslint 9, typescript 5.

**Storage**: N/A — static export, no database. Get Matched submissions persist client-side (sessionStorage) and POST to a third-party form backend. No self-hosted backend.

**Testing**: No unit-test framework currently configured. Verification is: `next build` (static export succeeds), `tsc --noEmit` (zero type errors), `eslint .` (zero lint errors), plus manual behavior checks (keyboard nav, reduced-motion, Get Matched flow). The constitution (v1.1.0 Testing standard) mandates these three CLI gates.

**Target Platform**: Static export deployed to any static host (Vercel/Netlify/Cloudflare Pages). No server runtime. Pre-rendered HTML for all 58 routes.

**Project Type**: Static web site (content + lead capture). Not a web service.

**Performance Goals**: Largest content page hero/feature image + primary text loads on a throttled slow connection in under 3 seconds (SC-009). All pages pre-rendered HTML (SC-004/FR-032).

**Constraints**: No server runtime, no request-time API calls (Constitution Principle V). No cookies, no PII collection (analytics). No fabricated content (Constitution Principle II + FR-006a). AI city imagery must be atmospheric, not fake documentary (FR-019a). Build/lint/type-check must all pass (Constitution Testing standard).

**Scale/Scope**: 58 routes, ~54 content pages, 10 placeholder pages to author, 8 city hero images + 4 blog feature images + 1 homepage hero + branded OG images to generate, 1 form to wire to a form backend, analytics script to add, a11y polish across all pages.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution v1.1.0 gates evaluated against this feature's plan:

| Principle / Standard | Status | Evidence |
| --- | --- | --- |
| I. Cute, Not Corporate | PASS | Tone/voice preserved; mascot and visual identity unchanged. |
| II. Trust Through Honesty | PASS | Content independence (FR-006); no-fabrication guardrail (FR-006a); AI imagery trust guardrail (FR-019a); privacy note (FR-012a). |
| III. International-First | PASS | Simple words, no idioms; a11y and slow-connection performance; cookieless analytics no consent banner. |
| IV. Parents Must Trust Us Too | PASS | Real visual identity, OG images, professional polish (P4). |
| V. Static and Fast | PASS | Static export, no server runtime; form-backend POST is client-side, not our runtime; analytics is a client script. |
| VI. Content Is the Product | PASS | 10 placeholder pages completed (P1); every feature serves content. |
| VII. Lead Capture Without Creepiness | PASS | Multi-step low-friction form, privacy note, no forced signup (FR-012/012a). |
| VIII. Spec-Driven Development | PASS | This feature flows through the spec-kit workflow; constitution governs. |
| Tech stack | PASS | Next.js 16 static export, React 19, TS, Tailwind v4, Framer Motion — unchanged. |
| Accessibility | PASS | FR-024..028 cover keyboard, focus, touch targets, labels, ARIA, reduced-motion. |
| SEO | PASS | FR-013..018 cover titles, descriptions, canonicals, OG, sitemap, robots, JSON-LD. |
| Testing | PASS | Build + tsc + eslint gates (FR-029/030/031, SC-008). |
| Visual Identity | PASS | terra/parchment/Instrument Serif/Satoshi/Inter/Rusty — unchanged. |

**No violations. No complexity tracking entries needed.**

## Project Structure

### Documentation (this feature)

```text
specs/001-mvp-completion/
├── plan.md              # This file
├── research.md          # Phase 0 — research decisions
├── data-model.md        # Phase 1 — entities + content contract
├── quickstart.md        # Phase 1 — run/build/lint commands
├── contracts/
│   ├── form-backend-contract.md
│   ├── seo-metadata-contract.md
│   └── content-page-contract.md
├── checklists/
│   └── requirements.md  # Spec quality checklist (from /speckit-specify)
└── tasks.md             # Phase 2 — generated by /speckit-tasks (NOT this command)
```

### Source Code (repository root — brownfield, existing layout)

```text
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata defaults, MotionProvider, skip link
│   ├── globals.css             # Tailwind v4 + theme tokens (terra/parchment/charcoal/...)
│   ├── sitemap.ts              # 54 routes (add /get-matched/thank-you/ if indexable — it is not)
│   ├── robots.ts               # allow all + sitemap ref
│   └── (site)/                 # Route group for all marketing/content pages
│       ├── layout.tsx          # Site header + footer chrome
│       ├── page.tsx            # Homepage (WebSite JSON-LD)
│       ├── learn-chinese/
│       │   ├── hsk-guide/
│       │   │   ├── what-is-hsk/page.tsx          # PLACEHOLDER — author real content
│       │   │   ├── hsk-levels-explained/page.tsx # PLACEHOLDER
│       │   │   ├── how-to-prepare/page.tsx       # PLACEHOLDER
│       │   │   ├── hsk-and-visas/page.tsx        # PLACEHOLDER
│       │   │   └── career-opportunities/page.tsx # PLACEHOLDER
│       │   └── ... (other learn-chinese pages: real content)
│       ├── study-in-china/
│       │   ├── budget-guide/page.tsx             # PLACEHOLDER
│       │   ├── how-to-find-a-school/page.tsx     # PLACEHOLDER
│       │   ├── immersion-advantage/page.tsx      # PLACEHOLDER
│       │   ├── online-vs-in-china/page.tsx       # PLACEHOLDER
│       │   ├── tuition-costs/page.tsx            # PLACEHOLDER
│       │   └── ... (hub: real content)
│       ├── cities/{beijing,chengdu,foshan,guangzhou,kunming,shanghai,shenzhen,zhuhai}/page.tsx  # real content
│       ├── visa-guide/...        # real content (X1/X2 deep pages, physical exam, rejection, cover letter)
│       ├── blog/{4 articles}/page.tsx            # real content (Article JSON-LD)
│       ├── faq/page.tsx          # real content (FAQPage JSON-LD)
│       └── get-matched/
│           ├── page.tsx          # server wrapper
│           ├── page-client.tsx   # 351-line multi-step form — wire form-backend POST + privacy note + retry
│           └── thank-you/{page.tsx,page-client.tsx}
├── components/
│   ├── json-ld.tsx              # JSON-LD injector (extend usage to city/visa/HSK/study pages)
│   ├── layout/{header,footer,mobile-nav}.tsx
│   ├── providers/motion-config.tsx   # Framer Motion + reduced-motion尊重
│   ├── sections/{hero-home,journey-flow,featured-guides,content-page,pillar-hero,...}.tsx
│   └── ui/{cta-box,pull-quote,stat-callout,data-table,city-comparison-strip,timeline,step-wizard,author-byline,scroll-spy-toc,star-rating,toc-sidebar,guide-card}.tsx
├── data/
│   ├── site.ts                  # site name/url/author/contact
│   ├── navigation.ts            # mainNav + footerNav
│   └── faqs.ts                  # FAQ entries
└── lib/utils.ts                 # cn() class merge

public/
├── favicon.svg                  # 学 mark (verify/polish)
├── images/{cities,blog}/        # EMPTY — generate AI hero/feature images here
└── og/                          # EMPTY — generate branded 1200×630 OG templates here
```

**Structure Decision**: Brownfield — keep the existing single-project Next.js App Router layout. No new top-level directories. All work happens inside `src/app/(site)/`, `src/components/`, `src/data/`, and `public/{images,og}/`. The 10 placeholder pages are edited in place; no new routes are added (the route tree is already complete and the build passes).

## Complexity Tracking

> No Constitution Check violations — this section is intentionally empty.