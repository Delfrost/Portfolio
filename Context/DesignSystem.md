# Design System — Cyberpunk Game Theme

## Color Palette

### Dark Theme (Primary)
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#060918` | Page background — deep space navy |
| `--bg-secondary` | `#0c1229` | Card/section backgrounds |
| `--bg-elevated` | `#111a3a` | Elevated surfaces, inputs |
| `--text-primary` | `#e0e6ff` | Headings, important text |
| `--text-secondary` | `#7b8bb5` | Body text, descriptions |
| `--text-tertiary` | `#3d4f7c` | Labels, muted text |
| `--neon-cyan` | `#00e5ff` | Primary interactive — links, CTAs, active states |
| `--neon-magenta` | `#ff2d78` | Highlights, accents |
| `--neon-green` | `#00ff88` | Success, active status, data category |
| `--neon-gold` | `#ffd700` | Featured/legendary items, game category |
| `--neon-purple` | `#bf5fff` | Secondary accent |

### Light Theme
Muted versions of all neon colors for daylight readability.

## Typography

| Font | Family | Usage |
|------|--------|-------|
| **Orbitron** | `font-display` | Headings, HUD labels, game-style text |
| **Exo 2** | `font-body` | Body text, descriptions |
| **JetBrains Mono** | `font-mono` | Code, stats, labels, section markers |

## Key CSS Utilities

### `.border-gradient-animated`
Rotating neon gradient border using `@property --gradient-angle`. Cycles through cyan → magenta → purple → cyan.

### `.border-gradient-gold`
Golden variant for "legendary" featured items.

### `.hud-corners`
L-shaped corner decorations that give elements a HUD/targeting reticle feel. Requires child divs with `.hud-corner-tr` and `.hud-corner-bl` for all 4 corners.

### `.xp-bar` + `.xp-bar-fill.{cyan|green|gold}`
RPG-style progress bars with neon glow fills.

### `.glitch-text`
CSS-only glitch effect using clip-path animations. Requires `data-text` attribute.

### `.text-glow-{cyan|magenta|green|gold}`
Neon text-shadow glow effects.

### `.glass`
Glassmorphism with blur and saturation boost.

### `.scanlines`
CRT scanline overlay (global, very subtle).

### `.cyber-grid`
Background grid pattern fading from center outward.

## Component Hierarchy

```
Layout
├── CyberGrid (bg)
├── Scanlines (overlay)
├── AmbientGlow (bg effects)
├── Navbar (game menu, glass)
├── Main
│   ├── Hero (title screen)
│   ├── Projects (achievements)
│   ├── SkillsMatrix (character stats)
│   ├── ExperienceTimeline (quest log)
│   └── ContactSection (comms)
└── Footer (HUD footer)
```

## Animation Principles

1. **Entrance**: Elements fade up with blur-to-clear transition
2. **Interactions**: Neon glow intensifies on hover
3. **Borders**: Animated gradient rotation on featured cards
4. **Progress**: XP bars fill with easing on scroll entry
5. **Text**: Glitch effect on hero name, typing cursor on labels
6. **Reduced motion**: All animations respect `prefers-reduced-motion`