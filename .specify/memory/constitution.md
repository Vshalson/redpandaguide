<!--
Sync Impact Report
- Version change: 1.0.0 -> 1.1.0
- Modified principles: none renamed
- Added sections:
  - Principle VIII. Spec-Driven Development
  - Development Standards > Testing
  - Governance > Amendment Procedure
  - Governance > Versioning Policy
  - Governance > Compliance Review
- Removed sections: none
- Templates requiring updates:
  - .specify/templates/plan-template.md        ✅ no update needed (no constitution-check section)
  - .specify/templates/spec-template.md        ✅ no update needed (scope/requirements format unaffected)
  - .specify/templates/tasks-template.md       ✅ no update needed (task categories unaffected)
  - .specify/templates/constitution-template.md ✅ no update needed (source template stays generic)
- Follow-up TODOs: none
-->

# Red Panda Guide Constitution

## Core Principles

### I. Cute, Not Corporate
Red Panda Guide is a friendly companion, not a faceless agency. Every visual, word, and interaction should feel warm and approachable. The red panda mascot embodies this: playful, trustworthy, non-threatening. No aggressive sales tactics. No jargon. No intimidation.

### II. Trust Through Honesty
We make money from school referrals, but our content must remain fiercely independent. No school gets favorable coverage because they pay. Readers must never feel sold to. Transparency about commissions builds long-term trust. Every recommendation is earned, not bought.

### III. International-First
Our audience speaks many native languages and varying English fluency. Use simple words. Avoid idioms. Short sentences. Concrete examples over abstract concepts. Visuals explain where words might fail. The site must feel welcoming to someone from São Paulo, Lagos, or Jakarta.

### IV. Parents Must Trust Us Too
Students share our content. Parents pay the bills. Both need to feel confident. For students: cute mascot, memes, shareable visuals. For parents: clear expertise, real credentials, transparent process, professional polish. Never sacrifice one for the other.

### V. Static and Fast
The site is statically exported. No server runtime, no API calls at request time. Every page is pre-rendered HTML. Fast loading matters for global audiences on slower connections. Images are optimized. No bloat.

### VI. Content Is the Product
The guides, city comparisons, visa walkthroughs, and blog posts are why people come. Every feature exists to make content more useful, discoverable, or trustworthy. Fancy interactions that don't serve content are waste.

### VII. Lead Capture Without Creepiness
The "Get Matched" form helps students find schools. It must feel helpful, not extractive. Multi-step, low friction, clear value at each step. No dark patterns. No forced signups to read content.

### VIII. Spec-Driven Development
Every feature, change, or fix MUST flow through the Spec Kit workflow before implementation: `specify → clarify → plan → tasks → analyze → checklist → implement`. No feature code is written without a `spec.md`, `plan.md`, and `tasks.md` in `specs/<NNN>-<feature>/`. The `/speckit.analyze` and `/speckit.checklist` review gates MUST run and be cleared before `/speckit.implement`. The constitution outranks any ad-hoc preference; if a decision conflicts with it, amend the constitution first (with user approval) or choose the constitution-compliant option.

## Development Standards

### Technology
- Next.js 16 with static export (`output: "export"`)
- React 19, TypeScript, Tailwind CSS v4
- Framer Motion for animations (respect `prefers-reduced-motion`)
- No runtime dependencies on external APIs
- No server runtime; every page is pre-rendered HTML

### Accessibility
- Keyboard navigable throughout
- Visible focus rings (2px outline, 3px offset)
- Minimum 44×44px touch targets
- Descriptive alt text on all images
- Screen reader announcements for dynamic content (form steps, errors, success)

### SEO
- Unique meta description on every page (150–160 chars)
- JSON-LD structured data (WebSite, Article, BreadcrumbList, FAQPage)
- Canonical URLs
- Pre-generated OG images (1200×630)
- Comprehensive sitemap

### Testing
- TypeScript strict mode MUST pass with zero errors (`tsc --noEmit`).
- ESLint MUST pass with zero errors (`eslint .`).
- The production build MUST succeed (`next build` with static export).
- Every interactive component MUST be keyboard-operable and verified against `prefers-reduced-motion`.
- Form flows (e.g. Get Matched) MUST be exercised end-to-end, including validation errors and the success state.
- No feature is considered done until the build, lint, and type-check all pass on the feature branch.

### Visual Identity
- Primary accent: `terra` (#c4622d) — red panda ginger fur
- Warm neutrals: `parchment` (#f5f2ec), `cream` (#faf8f3), `ivory` (#fdfcfa)
- Dark text: `charcoal` (#1e1c17)
- Typography: Instrument Serif (headings), Satoshi (body), Inter (UI)
- Mascot: Rusty the Red Panda — round, friendly, big-eyed

## Governance

This constitution guides all technical decisions, content creation, and design choices. When in doubt, choose the option that better serves the student's journey. Complexity must be justified. Features that don't help a student decide where to study in China don't get built.

### Amendment Procedure
1. Any team member or agent MAY propose an amendment by editing `.specify/memory/constitution.md` and bumping the version per the policy below.
2. Amendments that add, remove, or redefine a principle REQUIRE explicit user approval before ratification. Clarification-only patches (wording, typos, non-semantic refinements) do not.
3. The amendment MUST include a Sync Impact Report prepended as an HTML comment (version change, added/removed/modified sections, template impact, follow-up TODOs).
4. Dependent templates (`plan`, `spec`, `tasks`, `constitution`) MUST be reviewed for alignment and noted in the report as ✅ updated or ⚠ pending.
5. Approved amendments are committed with a message of the form `docs: amend constitution to vX.Y.Z (<summary>)`.

### Versioning Policy
The constitution follows semantic versioning:
- **MAJOR**: a principle is removed or redefined in a backward-incompatible way.
- **MINOR**: a new principle, section, or materially expanded guidance is added.
- **PATCH**: clarification, wording, typo, or non-semantic refinement.

### Compliance Review
- `/speckit.analyze` MUST pass with no unresolved spec↔plan↔tasks drift before `/speckit.implement`.
- `/speckit.checklist` MUST pass with every acceptance item satisfied before a feature is marked done.
- The tech-stack constraints (Next.js 16 static export, no runtime APIs) are non-negotiable; any deviation MUST be raised as a constitution conflict, not silently introduced.

**Version**: 1.1.0 | **Ratified**: 2026-06-03 | **Last Amended**: 2026-07-04