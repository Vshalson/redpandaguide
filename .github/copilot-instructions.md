<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
<!-- SPECKIT END -->

## Spec-Driven Development (Spec Kit)

This project uses [Spec Kit](https://github.com/github/spec-kit) for Spec-Driven Development. **All feature work MUST flow through the spec-kit workflow — never ad-hoc code.** When asked for a feature, change, or fix of any size, route it through the workflow below before touching implementation files.

### Foundational document
- `.specify/memory/constitution.md` — the Red Panda Guide constitution (principles, tech stack, a11y, SEO, visual identity). Read it before any feature work. Every spec, plan, and implementation MUST adhere to it. The constitution outranks any ad-hoc preference.

### Workflow (in order, per feature)
1. `/speckit.constitution` — review/amend governing principles (ratified v1.0; amend only with explicit user approval).
2. `/speckit.specify` — define the **what** and **why** (not the tech stack). Creates `specs/<NNN>-<feature>/spec.md` on a new numbered branch.
3. `/speckit.clarify` — resolve underspecified areas. **Required** before planning.
4. `/speckit.plan` — produce `plan.md` plus `research.md`, `data-model.md`, `contracts/`, `quickstart.md`.
5. `/speckit.tasks` — generate dependency-ordered `tasks.md` with `[P]` parallel markers and file paths.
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
- Keep `specs/` artifacts updated when intended behavior changes (brownfield loop).
- When in doubt, choose the option that better serves the student's journey to decide where to study in China.

### Copilot Coding Agent notes
The spec-kit slash commands are installed as GitHub Copilot agents/prompts under `.github/agents/` and `.github/prompts/`. Address the relevant agent directly (e.g. `@speckit-specify`) or invoke via `/speckit.*` slash commands. The full agent-instruction set also lives in `AGENTS.md`, which Copilot reads automatically.
