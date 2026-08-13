# AGENTS.md — Instructions for AI Coding Agents (Antigravity / Claude Code / others)

This file tells any agentic coding tool how to work in this repository. Read this file first, in full, before writing or modifying any code.

---

## 1. Read Order

Before generating any code, read in this order:
1. `docs/PRD.md` — what we're building and why.
2. `docs/TRD.md` — how it's built, architecture, data schema.
3. `docs/DESIGN_SYSTEM.md` — visual/motion rules, non-negotiable.
4. `docs/EVALS.md` — the checklist your output will be judged against.
5. `data/*.json` — the actual content that must drive the UI (never invent placeholder content when real data exists here).

If a Stitch-exported design or screenshot is provided (`docs/stitch-prompts/`), treat it as the visual target, but implement it with the component contracts in `TRD.md §2.3` — do not copy any inline styles Stitch may output; convert everything to Tailwind utility classes per the design tokens in `DESIGN_SYSTEM.md`.

---

## 2. Ground Rules

- **TypeScript strict mode always.** No `any` without a `// TODO` justification comment.
- **No new dependencies** without checking they're already listed in `TRD.md §1`. If a task seems to need a new package, stop and flag it rather than silently installing.
- **No inline styles / no arbitrary hex colors.** Use Tailwind classes mapped to the CSS variables in `DESIGN_SYSTEM.md §2`. If a needed token doesn't exist yet, add it to `tailwind.config.ts` and `globals.css` first, then use it — don't hardcode.
- **Component contracts are fixed.** Follow the prop shapes in `TRD.md §2.3`. If a component needs a prop not listed there, update the TRD section in the same PR/commit — docs and code must never drift apart.
- **Data-driven, not hardcoded.** Any content that exists in `data/*.json` must be rendered from that file, never duplicated as hardcoded JSX strings.
- **Accessibility is not optional.** Every interactive element needs a visible focus state and correct semantics (see `TRD.md §5`). Do not ship a component that fails a basic keyboard-only walkthrough.
- **Motion respects reduced-motion.** Any Framer Motion usage must branch on `useReducedMotion()`. Copy the pattern already established in `lib/motion.ts` if it exists; otherwise create it there, not ad hoc per component.
- **Commit hygiene.** Small, single-purpose commits with descriptive messages (e.g., `feat(project-grid): add layout animation on filter change`, not `updates`). This repo is a portfolio piece — commit history itself is inspected by technical visitors.

---

## 3. Task Workflow

For any new feature or component:
1. Confirm the relevant PRD requirement and TRD component contract it maps to. Quote the section in your plan.
2. Check `DESIGN_SYSTEM.md` for the relevant visual spec section.
3. Implement the component in isolation with realistic data from `data/*.json`.
4. Verify against `EVALS.md` checklist items relevant to that component before considering it done.
5. If you touch filtering logic, add/update a unit test in `tests/unit/` — `lib/filters.ts` must stay at or above existing coverage.
6. If you touch a user-facing interaction flow, add/update a Playwright test in `tests/e2e/`.

---

## 4. What "Done" Means

A task is not complete until:
- [ ] TypeScript compiles with zero errors (`npm run typecheck`).
- [ ] ESLint passes with zero warnings on touched files.
- [ ] The component/page works correctly at 360px, 768px, 1280px, and 1920px viewport widths.
- [ ] Keyboard-only navigation reaches and operates every new interactive element.
- [ ] Dark and light themes both render correctly with no unreadable contrast.
- [ ] `prefers-reduced-motion: reduce` produces a non-broken, non-jarring experience.
- [ ] No console errors or warnings in the browser dev tools.
- [ ] Relevant section(s) of `EVALS.md` pass.

---

## 5. Things Agents Commonly Get Wrong (Guardrails)

- **Don't split projects by type again.** The entire point of this rebuild is one unified grid (`PRD.md §5.1`). Never introduce separate routes/tabs for "games" vs "apps."
- **Don't reintroduce Streamlit patterns.** No server-rendered-per-request widgets, no Python. This is a static Next.js site.
- **Don't over-animate.** Every animation duration is capped at ~500ms (`DESIGN_SYSTEM.md §8`). If something feels like a video intro, it's wrong for this brief.
- **Don't invent projects, employers, or dates.** All factual content (graduation year, employer, project names) must come from `data/*.json` or explicit user instruction — never fabricated to "fill space."
- **Don't use placeholder Lorem Ipsum in a final PR.** If real copy isn't available yet, leave a clearly marked `{/* TODO: copy needed */}` and flag it rather than shipping filler text.
- **Don't skip the empty-filter-state.** Even if it seems unreachable today, `PRD.md §5.1` requires it — future tag additions could create empty combinations.

---

## 6. File Ownership Map

| Directory | Owned by / Purpose |
|---|---|
| `app/` | Routing, layout, metadata — App Router conventions only |
| `components/` | All UI, organized by domain per `TRD.md §2.2` |
| `data/` | Source of truth content — treat as sacred, validate against `lib/types.ts` |
| `lib/` | Pure logic (filters, motion presets, utils) — must be unit-testable without React |
| `docs/` | This document set — keep in sync with actual implementation |
| `tests/` | Unit (Vitest) and E2E (Playwright) — see `TRD.md §8` for CI gates |

---

## 7. Escalation

If a requirement in `PRD.md`/`TRD.md` is ambiguous or contradicts what's feasible, do not silently guess and proceed with a major architectural decision. Flag the conflict explicitly (e.g., in a PR description or a `docs/OPEN_QUESTIONS.md` entry) and propose the resolution you'd apply, referencing `PRD.md §9` (existing open questions) as the pattern to follow.