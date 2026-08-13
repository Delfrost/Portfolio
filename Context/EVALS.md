# EVALS.md — Acceptance Criteria & Evaluation Checklist

This is the objective checklist used to evaluate whether the build (or any individual PR) meets the bar set by `PRD.md` and `TRD.md`. Both human reviewers and AI agents should run through this before marking work complete. Where a tool is named, use it; where "manual," a human/agent must actually perform the check, not assume a pass.

---

## 1. Functional Evals

| ID | Check | Method | Pass Criteria |
|---|---|---|---|
| F1 | All projects render in a single grid, no separate game/app pages | Manual | Zero routes exist that split by project type |
| F2 | Filter tags toggle correctly, multi-select works with OR logic | Manual + Playwright | Selecting 2 tags shows union of matches |
| F3 | Filtering has no page reload and no full re-render flash | Manual (Network tab) | Zero navigation requests fire on filter click |
| F4 | Filter state syncs to URL and survives refresh/back-button | Manual | `?tags=data,game` in URL restores correct filter state on load |
| F5 | Empty filter combination shows a designed empty state, not a blank grid | Manual (force via dev tools if unreachable normally) | Empty state component renders, not blank `<div>` |
| F6 | Every project card's repo/live links work or gracefully degrade | Manual | No `href="#"` or broken links; missing links hide the icon rather than showing a dead link |
| F7 | Résumé download link serves an actual, current PDF | Manual | File opens and matches latest résumé version |
| F8 | Contact email copy-to-clipboard works and shows confirmation | Manual + Playwright | Toast appears, clipboard contains correct email string |
| F9 | Theme toggle persists across page reloads, no flash-of-wrong-theme | Manual | Reload after toggling dark mode stays dark, no white flash |
| F10 | Timeline entries are in correct chronological order and content matches source data | Manual | Cross-check against `data/timeline.json` |

---

## 2. Performance Evals

| ID | Check | Method | Pass Criteria |
|---|---|---|---|
| P1 | Lighthouse Performance (mobile, throttled) | Lighthouse CI | ≥ 95 |
| P2 | Lighthouse Accessibility | Lighthouse CI | ≥ 95 |
| P3 | Lighthouse Best Practices | Lighthouse CI | ≥ 95 |
| P4 | Lighthouse SEO | Lighthouse CI | 100 |
| P5 | Cumulative Layout Shift | Lighthouse CI / WebPageTest | < 0.05 |
| P6 | Initial route JS bundle size (gzipped) | `next build` output | < 150KB |
| P7 | No render-blocking web fonts causing FOIT/FOUT flash | Manual (throttled network) | Fonts load via `next/font`, no visible swap jank |

---

## 3. Accessibility Evals

| ID | Check | Method | Pass Criteria |
|---|---|---|---|
| A1 | Zero critical/serious axe-core violations | `axe-core` CI run | 0 critical, 0 serious |
| A2 | Full keyboard-only walkthrough of every interactive element | Manual (unplug mouse) | Every action (filter, theme toggle, links, copy-email) reachable and operable via Tab/Enter/Space |
| A3 | Visible focus ring on every focusable element | Manual | No element relies on default browser outline being silently removed |
| A4 | Color contrast (both themes) | Manual with a contrast checker, or axe-core | ≥ 4.5:1 body text, ≥ 3:1 large text/UI |
| A5 | `prefers-reduced-motion` respected across all animated components | Manual (OS setting toggle) | No parallax/slide/scale animations play; content still fully usable |
| A6 | Screen reader pass on Hero, FilterBar, ProjectGrid, Timeline | Manual with VoiceOver/NVDA | All content announced meaningfully; no "button button" or unlabeled icon-only controls |

---

## 4. Responsive/Visual Evals

| ID | Check | Method | Pass Criteria |
|---|---|---|---|
| R1 | Layout correct at 360px, 768px, 1024px, 1280px, 1920px | Manual + Playwright visual snapshot | No horizontal scroll, no overlapping elements, no text clipping |
| R2 | Touch targets ≥ 44×44px on mobile | Manual | Measured via dev tools on mobile emulation |
| R3 | Navigation collapses to mobile menu below `md` breakpoint and functions correctly | Manual | Hamburger opens/closes, all links reachable |
| R4 | Timeline switches from alternating desktop layout to single-column mobile layout cleanly | Manual | No node overlaps the vertical line or overflows viewport |
| R5 | Typography scales fluidly without visually jarring jumps between breakpoints | Manual | Resize browser slowly from 360px→1920px, watch for pop/jump in text size |

---

## 5. Code Quality Evals

| ID | Check | Method | Pass Criteria |
|---|---|---|---|
| C1 | TypeScript strict mode, zero `any` without justification comment | `tsc --noEmit` + manual grep | Zero errors; any `any` has a `// TODO` explaining why |
| C2 | ESLint zero warnings | `npm run lint` | Clean run |
| C3 | `lib/filters.ts` has unit test coverage for all filter combinations | Vitest coverage report | ≥ 90% coverage on this file specifically |
| C4 | No hardcoded content that duplicates `data/*.json` | Manual grep for suspicious literal strings in components | Content flows from data files only |
| C5 | No arbitrary hex colors outside `DESIGN_SYSTEM.md` tokens | Manual grep for `#` hex codes in `.tsx`/`.css` outside `globals.css` | Zero matches |
| C6 | Component prop shapes match `TRD.md §2.3` contracts | Manual/code review | Any deviation is reflected back into TRD.md in the same PR |

---

## 6. Content Evals

| ID | Check | Method | Pass Criteria |
|---|---|---|---|
| N1 | All 6 launch projects present with complete required fields | Manual against `PRD.md §8` | Zero missing required schema fields |
| N2 | No Lorem Ipsum or placeholder copy in production build | Manual grep | Zero matches for "lorem", "TODO: copy" in built output |
| N3 | Graduation year, employer, and role details match verified source facts | Manual cross-check | Matches PRD §5.2 / user-provided source of truth exactly |

---

## 7. "Looks Like an Engineer Built It" Subjective Rubric

Score 1–5 each, target average ≥ 4.0 before launch:

- Visual coherence (consistent spacing, type scale, color tokens — nothing "off-brand")
- Motion feels purposeful, not decorative or excessive
- Interaction responsiveness (no lag on filter/hover/theme toggle)
- Absence of generic template tells (stock illustrations, default Bootstrap look, mismatched icon sets)
- Code/README/commit quality when a technical visitor clicks through to GitHub

---

## 8. Sign-off

Launch is approved only when:
- All **Functional**, **Accessibility**, and **Content** evals pass fully (no partials).
- **Performance** evals meet targets in production (not just local dev).
- **Subjective rubric** average ≥ 4.0, scored by at least one person other than the builder.