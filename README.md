# Red Panda Guide

The independent, no-fluff guide to learning Chinese and studying in China. Honest school comparisons, real cost data, visa walkthroughs, and city guides — written from Guangzhou by someone still doing it.

## Stack

- **Next.js 16** (static export, `output: "export"`) — no server runtime, no request-time API calls
- **React 19**, **TypeScript** (strict), **Tailwind CSS v4**
- **Framer Motion** for animation (respects `prefers-reduced-motion`)

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Verification gates

These three MUST pass before any work is considered done (Constitution v1.1.0 Testing standard):

```bash
npx tsc --noEmit     # zero type errors
npm run lint         # zero lint errors
npm run build        # static export succeeds for all routes
```

See [`specs/001-mvp-completion/quickstart.md`](./specs/001-mvp-completion/quickstart.md) for the full smoke-check list.

## Environment

Copy `.env.example` and fill in:

- `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — Get Matched form backend (Formspree/Getform/Netlify Forms). Without it the form renders and validates but submission shows the retry-error path.
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` / `NEXT_PUBLIC_PLAUSIBLE_SRC` — cookieless analytics. Leave empty to disable locally.

## Project layout

```
src/
├── app/(site)/        # all content pages (cities, visa, learn-chinese, study-in-china, blog, faq, get-matched)
├── components/        # sections, ui, layout, providers
└── data/              # site, navigation, faqs
public/                # favicon, images/, og/
specs/001-mvp-completion/  # spec, plan, tasks, contracts, checklists
.specify/memory/constitution.md  # governing principles
```

## Spec-Driven Development

This project uses [Spec Kit](https://github.com/github/spec-kit). All feature work flows through the spec-kit workflow (`specify → clarify → plan → tasks → analyze → checklist → implement`). See [`AGENTS.md`](./AGENTS.md) and [`.github/copilot-instructions.md`](./.github/copilot-instructions.md).

## Constitution

The project constitution (`.specify/memory/constitution.md`) governs all technical and content decisions: cute-not-corporate, trust through honesty, international-first, static and fast, content is the product, lead capture without creepiness, spec-driven development.