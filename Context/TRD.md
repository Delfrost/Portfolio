# Technical Requirements Document (TRD)

## Architecture

### Application Architecture
```
Next.js 16 App Router
├── app/
│   ├── layout.tsx          # Root layout, fonts, global overlays
│   ├── page.tsx            # Home page (client component with Suspense)
│   ├── not-found.tsx       # Custom 404
│   └── projects/[id]/      # Dynamic project detail pages (SSG)
├── components/
│   ├── hero/               # Hero section + ParticleField (Three.js)
│   ├── layout/             # Navbar, Footer, ThemeToggle
│   ├── projects/           # ProjectCard, ProjectGrid, FilterBar, EmptyState
│   ├── skills/             # SkillsMatrix, SkillChip
│   ├── timeline/           # ExperienceTimeline, TimelineNode
│   ├── contact/            # ContactSection, CopyEmailButton
│   └── ui/                 # Button, Badge, AnimatedText, SectionHeader, etc.
├── lib/
│   ├── motion.ts           # Framer Motion variants and transitions
│   ├── utils.ts            # Utility functions (cn, accent colors, etc.)
│   ├── types.ts            # TypeScript interfaces
│   ├── filters.ts          # Project filtering logic
│   └── useIsMounted.ts     # SSR-safe mounted check hook
├── Data/                   # JSON data files (projects, skills, timeline)
└── Context/                # Documentation (PRD, TRD, DesignSystem)
```

### Rendering Strategy
| Route | Strategy | Rationale |
|-------|----------|-----------|
| `/` | Client-side (CSR) | Interactive filters, animations, 3D canvas |
| `/projects/[id]` | Static (SSG) | Content doesn't change, `generateStaticParams` |
| `/not-found` | Static | Error page |

### State Management
- **No external state library** — React hooks (useState, useEffect, useSearchParams)
- **Theme**: localStorage + `data-theme` attribute on `<html>`
- **Filters**: URL search params (`?tags=Web,Data`)
- **Active section**: IntersectionObserver in Navbar

## Key Technical Decisions

### 1. Hydration Safety
All animated components gate framer-motion behind `useIsMounted()` hook:
```tsx
const isMounted = useIsMounted();
if (!isMounted) return <StaticFallback />;
```
This prevents SSR/client mismatch since motion components render different initial states.

### 2. Theme System
- CSS custom properties for all colors
- `data-theme` attribute on `<html>` (not class-based)
- Inline `<script>` in `<head>` for flash-free theme loading
- Default: dark theme (matches game aesthetic)

### 3. 3D Particle Field
- Lazy-loaded via `React.lazy()` + `<Suspense>`
- Uses imperative Three.js geometry (avoids R3F `bufferAttribute` TS issues)
- Hidden on mobile (`hidden lg:block`)
- Respects `prefers-reduced-motion`

### 4. Animation Architecture
- Framer Motion `whileInView` for scroll-triggered entrances
- `AnimatePresence` for filter transitions
- CSS animations for repeating effects (glitch, gradient rotation, glow pulse)
- `@property` rule for animating CSS custom properties

### 5. CSS Architecture
- Tailwind CSS v4 with `@theme` directive for token registration
- Custom CSS for complex effects (animated borders, HUD corners, glitch text)
- CSS custom properties for theming
- `@property` for gradient angle animation

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| next | 16.x | Framework |
| react | 19.x | UI library |
| typescript | 5.x | Type safety |
| tailwindcss | 4.x | Utility CSS |
| framer-motion | 12.x | Animation |
| three | latest | 3D rendering |
| @react-three/fiber | latest | React Three.js bridge |
| lucide-react | latest | Icons |
| clsx | latest | Class merging |
| tailwind-merge | latest | Tailwind class dedup |

## Performance Considerations

1. **Font optimization**: `next/font/google` with `display: swap`
2. **Image optimization**: `next/image` with responsive `sizes`
3. **Code splitting**: React.lazy for ParticleField (heavy Three.js bundle)
4. **CSS**: No runtime CSS-in-JS, pure Tailwind + static CSS
5. **Animation**: CSS for repeating effects, Framer Motion for one-time entrances
6. **Reduced motion**: Full support via `useReducedMotion` and `@media`