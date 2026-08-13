# Technical Requirements Document (TRD): Portfolio Overhaul

**Version:** 2.0
**Status:** Approved for build
**Companion doc:** `PRD.md`

---

## 1. Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** | SSG for all static content (projects, about, skills), file-based routing, built-in image/font optimization, best-in-class Vercel deploy story. |
| Language | **TypeScript** (strict mode) | Type-safe project schema catches data errors at build time; signals engineering rigor to technical visitors. |
| Styling | **Tailwind CSS** | Utility-first, fast iteration, small final CSS via purge, easy to enforce a design-token-driven theme (see `DESIGN_SYSTEM.md`). |
| Animation | **Framer Motion** | Declarative layout animations (`layout` prop) are ideal for the filter-grid reflow; built-in `AnimatePresence` for enter/exit; respects reduced-motion via `useReducedMotion` hook. |
| Icons | **lucide-react** | Consistent, tree-shakeable icon set matching a clean dev-tool aesthetic. |
| Content | **Local JSON + MDX** | No backend. Project data in typed JSON; longer-form case-study content (optional, P1) in MDX. |
| Deployment | **Vercel** (primary) | Native Next.js support, preview deployments per PR, zero-config CI/CD from GitHub. |
| Analytics | **Plausible or Umami** | Privacy-friendly, no cookie banner needed, lightweight script. |
| Forms | **Formspree or a Vercel Edge Function** | Avoids standing up a backend just for a contact form. |
| Testing | **Vitest + React Testing Library** (unit), **Playwright** (E2E: filter interactions, keyboard nav, responsive snapshots) | Required for CI gates defined in §8. |
| Linting/Formatting | **ESLint + Prettier + Tailwind class sorting plugin** | Enforced pre-commit via Husky + lint-staged. |
| CI | **GitHub Actions** | Lint, typecheck, unit tests, Lighthouse CI, Playwright, on every PR. |

---

## 2. System Architecture

### 2.1 Rendering Strategy
- **Static Site Generation (SSG)** for all pages — no server runtime needed for content that doesn't change per-request. `generateStaticParams` used if project detail pages are added (P1).
- No database. All content sourced from `/data/*.json` and optionally `/content/*.mdx`, imported at build time.
- Contact form, if implemented, uses a Vercel Edge Function or third-party POST endpoint — the only "dynamic" surface in the app.

### 2.2 Directory Structure

```
portfolio/
├── app/
│   ├── layout.tsx                 # Root layout: fonts, theme provider, metadata defaults
│   ├── page.tsx                   # Home: composes Hero, FilterBar, ProjectGrid, Skills, Timeline, Contact
│   ├── globals.css                # Tailwind directives + CSS variables (design tokens)
│   ├── not-found.tsx              # Custom 404
│   ├── sitemap.ts                 # Generated sitemap
│   └── robots.ts                  # Generated robots.txt
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   ├── hero/
│   │   └── Hero.tsx
│   ├── projects/
│   │   ├── FilterBar.tsx
│   │   ├── ProjectGrid.tsx
│   │   ├── ProjectCard.tsx
│   │   └── EmptyState.tsx
│   ├── skills/
│   │   ├── SkillsMatrix.tsx
│   │   └── SkillChip.tsx
│   ├── timeline/
│   │   ├── ExperienceTimeline.tsx
│   │   └── TimelineNode.tsx
│   ├── contact/
│   │   ├── ContactSection.tsx
│   │   └── CopyEmailButton.tsx
│   └── ui/                        # Low-level reusable primitives (Button, Badge, Toast, CommandPalette)
├── data/
│   ├── projects.json
│   ├── skills.json
│   └── timeline.json
├── lib/
│   ├── types.ts                   # TypeScript interfaces for all data schemas
│   ├── filters.ts                 # Pure filtering logic (unit-tested in isolation)
│   └── utils.ts
├── public/
│   ├── resume.pdf
│   └── images/projects/...
├── docs/                          # This document set (PRD, TRD, design system, agent files, evals)
├── tests/
│   ├── unit/
│   └── e2e/
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

### 2.3 Core Component Contracts

```tsx
// <Hero />
// Renders name, rotating tagline, credential line, CTAs.
// No props — reads static content from a co-located constants file.

// <FilterBar activeFilters, onToggleFilter, availableTags, resultCount />
// Controlled component. Parent (page.tsx or a client wrapper) owns filter state
// and syncs it to the URL query string via useSearchParams / useRouter.

// <ProjectGrid projects, activeFilters />
// Applies lib/filters.ts logic, wraps children in <AnimatePresence>,
// uses Framer Motion `layout` for reflow animation.

// <ProjectCard project />
// Pure presentational. Renders title, description, tech badges, category badges,
// repo/live links, hover interaction (CSS-only preferred, JS fallback gated by
// `pointer: fine` media query).

// <ExperienceTimeline entries />
// Renders TimelineNode list; uses IntersectionObserver (via a small custom hook,
// `useInView`, or Framer Motion's `whileInView`) for scroll-reveal.
```

### 2.4 State Management
- No global state library needed. Filter state lives in URL search params (single source of truth), read via `useSearchParams`, mutated via `useRouter().push` with `scroll: false`.
- Theme (dark/light) managed via a minimal context provider + `localStorage`, with a blocking inline script in `<head>` to prevent flash-of-wrong-theme.

---

## 3. Unified Data Schema (Projects)

All project entries conform to the following TypeScript interface (source of truth in `lib/types.ts`), with `data/projects.json` validated against it at build time:

```typescript
export type ProjectCategory =
  | "Data Analytics"
  | "Game Development"
  | "Enterprise"
  | "Machine Learning"
  | "Freelance"
  | "Infrastructure";

export interface Project {
  id: string;                     // kebab-case, unique
  title: string;
  shortDescription: string;       // ~1 sentence, shown on card
  longDescription?: string;       // 2-4 sentences, shown on hover/expand or detail view
  techStack: string[];            // e.g. ["Next.js", "Web Dev"]
  category: ProjectCategory[];    // drives filtering — OR logic against active filters
  repoUrl?: string;                // omit if private; UI must handle gracefully
  liveUrl?: string;                // omit if no live demo; UI must handle gracefully
  previewImage?: string;           // path under /public/images/projects/
  previewVideo?: string;           // optional gameplay GIF/MP4 for game projects
  featured?: boolean;              // featured projects can render larger in the grid
  status: "live" | "archived" | "in-progress";
}
```

Example (`data/projects.json`):

```json
[
  {
    "id": "jdm-erp",
    "title": "JDM Garage Custom ERP",
    "shortDescription": "Two-phase custom ERP built for a real automotive garage business.",
    "longDescription": "Designed and delivered a two-phase custom application and ERP system for JDM Jagdamba Garage, covering core operational workflows with visualizer add-ons scoped as a separate phase.",
    "techStack": ["Next.js", "Web Dev"],
    "category": ["Enterprise", "Freelance"],
    "repoUrl": "https://github.com/yourname/jdm-erp",
    "liveUrl": null,
    "previewImage": "/images/projects/jdm-erp.png",
    "featured": true,
    "status": "live"
  },
  {
    "id": "the-job-game",
    "title": "The Job",
    "shortDescription": "A narrative-driven game with custom physics and AI-driven NPC behavior.",
    "techStack": ["Unity", "C#"],
    "category": ["Game Development"],
    "repoUrl": "https://github.com/yourname/the-job",
    "previewVideo": "/images/projects/the-job-gameplay.mp4",
    "status": "live"
  },
  {
    "id": "log-analyzer",
    "title": "Real-Time Log Analyzer",
    "shortDescription": "Backend system detecting network anomalies in real time using ML.",
    "techStack": ["ELK Stack", "Machine Learning"],
    "category": ["Data Analytics", "Infrastructure"],
    "repoUrl": "https://github.com/yourname/log-analyzer",
    "status": "live"
  }
]
```

`data/skills.json` and `data/timeline.json` follow analogous typed schemas (`Skill`, `TimelineEntry`) defined in `lib/types.ts` — see `DESIGN_SYSTEM.md` for how these render visually.

---

## 4. Migration Strategy (Detailed)

| Step | Actions | Exit Criteria |
|---|---|---|
| 1. Initialization | `npx create-next-app@latest` with TypeScript, Tailwind, App Router, ESLint. Install Framer Motion, lucide-react. Set up Husky + lint-staged. | `npm run dev` renders default page; lint/format hooks fire on commit. |
| 2. Design System Setup | Implement `tailwind.config.ts` tokens from `DESIGN_SYSTEM.md` (colors, type scale, spacing, radii, shadows). Build low-level `ui/` primitives (Button, Badge, Card shell, Toast). | Storybook or a `/dev/components` preview route shows all primitives in both themes. |
| 3. Data Porting | Convert all existing project/skill/timeline content into the typed JSON schema (§3). Validate with a build-time Zod schema check. Confirm ambiguous entries (TypeSlayer, Beacon SOS stacks/categories — see PRD §9 open questions) before finalizing. | `npm run validate:data` passes with zero schema errors. |
| 4. Cleanup | Remove `app.py`, `requirements.txt`, any Streamlit config, and old static assets no longer referenced. | `git grep -i streamlit` returns no results in the main branch. |
| 5. UI Build | Build components bottom-up: primitives → ProjectCard → ProjectGrid/FilterBar → Hero → SkillsMatrix → ExperienceTimeline → ContactSection → Navbar/Footer/ThemeToggle. Wire `lib/filters.ts` and URL state sync. | All components render real data; filtering works with zero console errors; Lighthouse run locally meets PRD §6.3 targets. |
| 6. Interaction Polish | Add Framer Motion transitions, scroll-reveal, hover states, command palette (P1), 404 page, theme toggle persistence. | Manual QA pass against `EVALS.md` interaction checklist. |
| 7. Accessibility & Performance Pass | Run axe-core, keyboard-only navigation pass, `prefers-reduced-motion` verification, image/font optimization audit. | Zero critical axe violations; Lighthouse ≥ targets in PRD §6.3. |
| 8. Testing | Unit tests for `lib/filters.ts` and data schema validation; Playwright E2E for filter interactions, theme toggle, keyboard nav, mobile viewport snapshots. | CI green on all suites. |
| 9. Launch | Connect repo to Vercel, configure custom domain, verify OG/meta tags render correctly (test via social card debuggers), submit sitemap. | Production URL live, Lighthouse CI passing in production, PRD success metrics instrumented. |

---

## 5. Accessibility Requirements (Detailed)

- All interactive elements reachable via `Tab`, with visible focus rings (never `outline: none` without a replacement focus style).
- Filter Bar buttons are real `<button>` elements with `aria-pressed` reflecting active state.
- Project cards are `<article>` elements; links inside have descriptive accessible names (not bare "Learn more").
- Color contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text/UI components, verified in both light and dark themes.
- Motion: every Framer Motion animation checks `useReducedMotion()` and falls back to opacity-only or instant transitions.
- Timeline and skills matrix must be fully understandable with CSS/animations disabled (progressive enhancement, not animation-dependent comprehension).

---

## 6. Performance Budget

| Resource | Budget |
|---|---|
| Total JS (gzipped, initial route) | < 150KB |
| Total CSS (gzipped) | < 30KB |
| Largest Contentful Paint | < 1.8s (throttled 4G, mid-tier mobile CPU) |
| Cumulative Layout Shift | < 0.05 |
| Total Blocking Time | < 150ms |
| Images | AVIF/WebP, responsive `srcset`, explicit `width`/`height` to avoid CLS |

Enforced via Lighthouse CI budget assertions in `.github/workflows/ci.yml` — a PR that regresses past budget fails CI.

---

## 7. Build Phasing (P0 / P1 / P2)

| Priority | Scope |
|---|---|
| **P0 (Launch blocking)** | Unified project grid + filtering, Hero, Skills Matrix, Timeline, Contact/Résumé hub, responsive layout, dark/light theme, base accessibility + performance targets. |
| **P1 (Fast-follow, within 2 weeks of launch)** | Command palette (⌘K), MDX case-study detail pages for featured projects, dynamic OG image generation, live-demo iframe embeds. |
| **P2 (Backlog)** | i18n, blog/MDX articles section, analytics dashboard, contact form spam protection (hCaptcha), animated background canvas upgrade. |

---

## 8. CI/CD Pipeline

`.github/workflows/ci.yml` runs on every PR:
1. `npm ci`
2. `npm run lint` (ESLint + Prettier check)
3. `npm run typecheck` (`tsc --noEmit`)
4. `npm run validate:data` (Zod schema validation against JSON content)
5. `npm run test` (Vitest unit tests)
6. `npm run build`
7. `npm run test:e2e` (Playwright, headless, against the built app)
8. Lighthouse CI (`@lhci/cli`) against the built app, budgets from §6

Merges to `main` trigger Vercel production deploy; all other branches get preview deployments with unique URLs (useful for sharing progress with recruiters/clients before final launch).

---

## 9. Environment & Secrets

- No secrets required for the core static site.
- If a contact form backend (Formspree or Edge Function + email provider) is used, store the endpoint/API key in Vercel Environment Variables, never committed to the repo. Document required variables in `.env.example`.

---

## 10. Browser & Device Support Matrix

| Category | Support |
|---|---|
| Desktop browsers | Latest 2 versions of Chrome, Firefox, Safari, Edge |
| Mobile browsers | Latest iOS Safari, latest Chrome on Android |
| Screen sizes tested | 360px (small mobile), 768px (tablet), 1280px (laptop), 1920px (desktop) |
| Reduced motion | Explicitly tested with OS-level "reduce motion" enabled |
| Dark mode | Explicitly tested with OS-level dark mode default |