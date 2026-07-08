<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Spec-Driven Development (Spec Kit)

This project uses [Spec Kit](https://github.com/github/spec-kit) for Spec-Driven Development. **All feature work MUST flow through the spec-kit workflow — never ad-hoc code.** When a user asks for a feature, change, or fix of any size, route it through the workflow below before touching implementation files.

### Foundational document
- `.specify/memory/constitution.md` — the Red Panda Guide constitution (principles, tech stack, a11y, SEO, visual identity). Read it before any feature work. Every spec, plan, and implementation MUST adhere to it. The constitution outranks any ad-hoc preference.

### Workflow (in order, per feature)
1. `/speckit.constitution` — review/amend governing principles (already ratified v1.0; amend only with explicit user approval).
2. `/speckit.specify` — define the **what** and **why** (not the tech stack). Creates `specs/<NNN>-<feature>/spec.md` on a new numbered branch.
3. `/speckit.clarify` — resolve underspecified areas. **Required** before planning; do not skip.
4. `/speckit.plan` — produce `plan.md` plus `research.md`, `data-model.md`, `contracts/`, `quickstart.md`.
5. `/speckit.tasks` — generate dependency-ordered `tasks.md` with `[P]` parallel markers, file paths, and TDD ordering.
6. `/speckit.analyze` — cross-artifact consistency & coverage check (spec ↔ plan ↔ tasks). **Run before implementing.**
7. `/speckit.checklist` — generate the feature's custom acceptance checklist.
8. `/speckit.implement` — execute tasks in order, respecting dependencies and TDD.
9. `/speckit.converge` — if the codebase has drifted from specs, append missing work as new tasks.

### Spec review gates (do not skip)
Before every `/speckit.implement`, run `/speckit.analyze` and `/speckit.checklist` and address every finding. These two commands ARE the spec review kit for this project — they catch spec/plan/task drift, missing coverage, and inconsistent requirements before code is written.

### Artifact locations
- Feature specs/plans/tasks: `specs/<NNN>-<feature>/`
- Templates: `.specify/templates/`
- Constitution: `.specify/memory/constitution.md`
- Helper scripts: `.specify/scripts/bash/`

### Rules
- Never write feature code without a `spec.md` + `plan.md` + `tasks.md` in `specs/`.
- Never bypass the constitution. If a decision conflicts with it, amend the constitution first (with user approval) or pick the constitution-compliant option.
- Tech stack is fixed by the constitution: Next.js 16 static export (`output: "export"`), React 19, TypeScript, Tailwind v4, Framer Motion. **No runtime API dependencies.** No server runtime.
- Keep `specs/` artifacts updated when intended behavior changes (brownfield loop — see `docs/guides/evolving-specs.md` in spec-kit).
- When in doubt, choose the option that better serves the student's journey to decide where to study in China.
