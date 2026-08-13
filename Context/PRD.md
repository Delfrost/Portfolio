# Product Requirements Document (PRD): Portfolio Overhaul

**Version:** 2.0
**Status:** Approved for build
**Owner:** [Your Name]
**Last updated:** 2026-07-06

---

## 1. Executive Summary

The current portfolio is a Streamlit application that separates "Games" and "Normal/App" projects into distinct sections. This fragments a single professional identity into two disconnected narratives and signals a data-science/notebook tool rather than production front-end engineering skill.

This PRD defines the rebuild of that portfolio into a single, high-performance, fully responsive **Next.js web application**. The new site must do three things simultaneously:

1. **Unify the narrative** — one grid, one identity, filterable by domain (Data, Web/Enterprise, Game Dev, ML) instead of siloed pages.
2. **Signal engineering competence** — the site itself is a proof-of-work artifact. Recruiters and technical peers should be able to tell, from the code quality, performance, and interaction polish, that this was built by someone who understands modern front-end engineering — not templated from a website builder.
3. **Convert visitors into action** — every visitor type (recruiter, freelance client, peer/collaborator) should reach a clear next step (download résumé, view repo, send email, view live demo) within seconds.

---

## 2. Problem Statement

| Current State | Problem | Target State |
|---|---|---|
| Streamlit app | Slow cold-starts, generic widget look, poor SEO, no client-side routing | Static/SSG Next.js app, sub-second loads, full SEO |
| Games vs. Apps split | Forces visitor to pick a lane; hides range | Single unified grid with tag filters |
| Static skills list | No visual hierarchy, hard to scan | Categorized, visually distinct skills matrix |
| No timeline | Recruiters can't quickly map education → freelance → upcoming role | Vertical interactive timeline |
| Manual updates require code changes across UI | High friction to add a new project | Central JSON/MDX data file drives all UI automatically |

---

## 3. Goals & Non-Goals

### 3.1 Goals
- G1: Ship a portfolio that loads in **under 1.5s** on a throttled 4G connection (Lighthouse Performance ≥ 95).
- G2: Present all projects (game dev + software + data) in one interactive, filterable gallery.
- G3: Make the site **provably interactive** — filtering, hover states, timeline scroll-reveal, and micro-animations that respond to user input, not just static content with a CSS coat of paint.
- G4: Achieve WCAG 2.1 AA accessibility compliance (keyboard nav, focus states, color contrast, reduced-motion support).
- G5: Make the codebase itself inspectable and impressive — clean component boundaries, typed data models, readable repo structure — since technical visitors will view-source and check the GitHub repo.
- G6: Enable content updates (new project, new skill, new timeline entry) via a single JSON/MDX edit with zero component code changes.

### 3.2 Non-Goals
- Not building a CMS or admin dashboard — content is git-managed, not user-managed.
- Not building a blog/CMS platform (may be a future phase, out of scope here).
- Not implementing user authentication, comments, or any backend database.
- Not supporting IE11 or legacy browsers (evergreen browsers only: last 2 versions of Chrome, Firefox, Safari, Edge).

---

## 4. Target Audience & Personas

### Persona 1: "Priya, Technical Recruiter"
- Scans a portfolio for **10–20 seconds** before deciding whether to keep reading.
- Needs to see: role fit (Data Analyst), graduation date, and 2–3 relevant projects, fast.
- Will click through to GitHub to check commit quality and READMEs.
- **Design implication:** Hero section must answer "who is this, what do they do, are they available" in one viewport, above the fold.

### Persona 2: "Marcus, Freelance Client"
- Cares about proof of delivered, real-world work (e.g., the JDM Garage ERP) more than GitHub stars.
- Wants to see business outcomes, not just tech stack.
- **Design implication:** Enterprise/freelance projects need an outcome-oriented description, not just a tech list.

### Persona 3: "Devika, Fellow Developer / OSS Collaborator"
- Cares about code quality, architecture decisions, and whether the game dev projects are playable/demoable.
- Will inspect network tab, check for accessibility, and may fork a repo.
- **Design implication:** Live demo links and repo links must be first-class, not buried; site performance and code cleanliness matter as much as content.

---

## 5. Core Features & Requirements

### 5.1 Unified Projects Gallery
- All projects (game dev, enterprise, data/ML) render in a **single CSS grid**, never split into separate pages or tabs.
- **Filter Bar** with multi-select tag toggles: `All`, `Data Analytics`, `Game Development`, `Enterprise`, `Machine Learning`, `Freelance`, `Infrastructure`.
- Filtering is **client-side, instant, and animated** — no page reload, no loading spinner. Cards that no longer match fade/scale out; matching cards reflow using an animated layout transition.
- Multiple tags can be active at once (OR logic across selected tags — a project matching *any* selected tag remains visible).
- Empty state: if a filter combination somehow yields zero results (future-proofing for filter combos), show a friendly empty state, not a blank grid.
- URL state sync: selected filters reflected in the URL query string (e.g., `?tags=data,ml`) so links are shareable and back/forward browser navigation works.

### 5.2 Professional Identity (Hero / About)
- Above-the-fold hero containing:
  - Name + one-line positioning statement.
  - Rotating/typewriter-style role tagline (e.g., "Data Analyst @ Capgemini (Incoming)" ⇄ "Full-Stack Engineer" ⇄ "Game Developer") — implemented with accessible, pausable animation (respects `prefers-reduced-motion`).
  - B.Tech CSE (2026, Parul University) credential line.
  - Co-founder / freelancer experience line.
  - Primary CTA: "Download Résumé" (PDF).
  - Secondary CTA: "View Projects" (scrolls to gallery) and "Contact Me."
- Subtle background treatment (e.g., animated gradient mesh, particle canvas, or geometric grid) that is performant (CSS/SVG or lightweight canvas, not a heavy WebGL library) and pauses when off-screen or `prefers-reduced-motion` is set.

### 5.3 Categorized Skills Matrix
- Three visually distinct categories, each with its own accent color/icon set:
  1. **Web & Enterprise:** Next.js, FastAPI, SAP ABAP/RAP.
  2. **Game Development:** Unity, C#, JavaScript (Phaser).
  3. **Data & Infrastructure:** ELK Stack, YOLO object detection, OCR.
- Each skill rendered as an interactive chip/card with hover state (slight lift + shadow + icon animation) — not flat static text.
- Optional proficiency indicator (subtle dot/bar, not a gimmicky animated progress bar that overstates precision).
- Skills matrix is keyboard-navigable (tab order logical, hover state also triggered on focus).

### 5.4 Experience & Timeline
- Vertical timeline, chronological, covering:
  - Parul University — B.Tech CSE (start–2026).
  - Segue 2026 Batch — professional training.
  - Freelance / co-founder work (e.g., JDM Jagdamba Garage engagement).
  - Upcoming: Data Analyst @ Capgemini.
- Scroll-triggered reveal animation (entries animate in as they enter viewport, using IntersectionObserver — not a scroll-jacking library).
- Each timeline node expandable/expanded-by-default with a short description; mobile view collapses to a single-column stacked timeline (no horizontal timeline on small screens).

### 5.5 Resume & Contact Hub
- Persistent (sticky or easily reachable) access to: GitHub, LinkedIn, email (mailto, and optionally a lightweight contact form using a serverless function or a service like Formspree — no custom backend), and downloadable PDF résumé.
- Footer includes the same links for redundancy plus a "last updated" build timestamp (nice technical touch, generated at build time).
- Contact section includes a copy-to-clipboard affordance for the email address with a toast/confirmation micro-interaction.

### 5.6 "Proof of Engineering" Touches (differentiators)
These are the details that make the site *look* built by an engineer rather than assembled from a template — include at least most of these:
- Custom 404 page with personality (not the framework default).
- Command palette (⌘K / Ctrl+K) for power-user navigation between sections/projects — optional stretch goal, high signal value.
- Dark/light theme toggle with system-preference detection and persisted choice (no flash-of-wrong-theme on load).
- Visible, well-formatted `README.md` and clean commit history on the linked GitHub repo (process requirement, not UI, but explicitly called out here because technical visitors check it).
- Subtle cursor/hover interactions on project cards (e.g., spotlight-follow border, tilt-on-hover) — tasteful, not gimmicky, and disabled on touch devices.
- Real, working live-demo links for as many projects as feasible, embedded via iframe or linked out, clearly labeled which is which.

---

## 6. User Experience (UX) Requirements

### 6.1 Responsive Design
- Mobile-first breakpoints (Tailwind defaults as baseline): `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px.
- Grid: 1 column on mobile, 2 columns on tablet (`md`), 3 columns on desktop (`lg+`).
- Navigation collapses to a hamburger/drawer menu below `md`.
- Touch targets minimum 44×44px on all interactive elements on mobile.
- Typography scales fluidly (`clamp()`-based sizing) rather than jumping at fixed breakpoints.

### 6.2 Interactivity Requirements
- All interactive elements must have distinct **default, hover, focus, active, and disabled** states.
- Page transitions and section reveals use Framer Motion with **staggered children** for lists (project grid, skills, timeline) rather than everything fading in simultaneously.
- Micro-interactions: button press feedback (scale-down on click), toast notifications for actions (copy email, form submit), animated filter-count badge on the Filter Bar.
- Loading states: skeleton loaders for any content that isn't instantly available (unlikely given SSG, but required if live GitHub stats/API calls are added later).
- All animations respect `prefers-reduced-motion: reduce` — fall back to instant/opacity-only transitions.

### 6.3 Performance Requirements
- Lighthouse scores (mobile, throttled): Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 100.
- Images served via `next/image` with responsive `srcset`, lazy-loaded below the fold, modern formats (AVIF/WebP with fallback).
- Fonts subset and self-hosted or loaded via `next/font` to avoid layout shift (zero Cumulative Layout Shift target).
- JS bundle: route-level code splitting; no single page ships more JS than necessary (audit with `next build` output).

### 6.4 SEO & Metadata
- Full Open Graph and Twitter Card metadata per page (dynamic OG image generation is a stretch goal).
- Semantic HTML throughout (`<main>`, `<nav>`, `<section>`, `<article>` for project cards, proper heading hierarchy).
- `sitemap.xml` and `robots.txt` generated at build time.
- JSON-LD structured data (`Person`, `CreativeWork` for featured projects) for rich search results.

---

## 7. Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| Lighthouse Performance (mobile) | ≥ 95 | CI-integrated Lighthouse CI on every PR |
| Time to Interactive | < 2.0s on throttled 4G | Lighthouse / WebPageTest |
| Accessibility score | ≥ 95, zero critical axe violations | axe-core CI check |
| Bounce rate (post-launch, via privacy-friendly analytics) | < 40% | Plausible/Umami |
| Résumé downloads / contact clicks per 100 visits | Baseline + track trend | Analytics event tracking |
| Time-to-add-new-project | < 5 minutes (edit JSON, push, auto-deploy) | Manual validation |

---

## 8. Content Requirements (Data Inventory)

All content must be ported into the unified schema (see TRD §4) before UI work is considered complete. Minimum project set for launch:

1. JDM Garage Custom ERP (Enterprise / Freelance)
2. The Job (Game Development)
3. Real-Time Log Analyzer (Data Analytics / Infrastructure / ML)
4. TypeSlayer (Game Development, tech stack TBD — confirm Phaser/Unity)
5. YOLO ANPR System (Machine Learning / Data Analytics)
6. Beacon SOS App (Web Dev / Enterprise — confirm category)

Each project entry requires: title, one-line description, 2–4 sentence detailed description, tech stack array, category array, repo URL, live URL (or "Demo unavailable" state handled gracefully in UI, never a broken link), and at least one preview image/GIF.

---

## 9. Risks & Open Questions

| Risk / Question | Impact | Mitigation |
|---|---|---|
| Some projects (e.g., Unity game "The Job") may not have a web-playable build | Broken "Live Demo" links or missing interactivity signal | Provide a captured gameplay GIF/video embed as fallback; label clearly as "Gameplay Preview" vs "Live Demo" |
| TypeSlayer and Beacon SOS tech stacks not fully specified in source data | Incomplete schema at build time | Confirm stack/category before Data Porting step (TRD §4) |
| Command palette and live-demo iframes are nice-to-haves that could slip the timeline | Scope creep | Explicitly tiered as P0/P1/P2 in TRD §7 (Build Phasing) |
| Custom cursor/hover effects can hurt performance or accessibility if overdone | Lighthouse/accessibility regression | Cap to CSS-only or lightweight JS, gate behind `prefers-reduced-motion` and pointer:fine media query |

---

## 10. Out of Scope for v1

- Blog / MDX articles section.
- Multi-language (i18n) support.
- Backend database or CMS.
- Analytics dashboard beyond a standard privacy-friendly tool.