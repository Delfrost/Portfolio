# Product Requirements Document (PRD)

## Product Overview

**Anant Vijay's Portfolio** — A cyberpunk/sci-fi game-themed personal portfolio website showcasing software engineering, data analytics, and game development skills.

## Goals

1. **Showcase skills** across three domains: web development, data analytics, and game development
2. **Visual storytelling** through a video game UI metaphor that demonstrates creative and technical ability
3. **Professional presence** that feels unique and memorable while remaining functional
4. **Performance** — fast load times, SSR/SSG where possible, accessibility compliance

## Target Audience

- **Recruiters & hiring managers** evaluating technical capability
- **Potential clients** seeking freelance engineering/analytics work
- **Fellow developers** who appreciate craft and attention to detail

## Core Features

### 1. Title Screen (Hero)
- Glitch-animated name display
- Role/class indicators with neon color coding
- Quick stats (employer, project count, domain count)
- Particle field visual background
- CTA buttons: "Start Exploring" and "Send Message"

### 2. Mission Log (Projects)
- Achievement-style project cards with rarity indicators (Legendary/Rare)
- Animated gradient borders on featured projects
- Category filtering with game-tab UI
- Project detail pages with "Mission Briefing" format
- Status indicators (Live/Active/Archived)

### 3. Character Stats (Skills)
- XP bar visualization for each skill
- Category grouping with HUD-style panels
- Corner decoration elements
- Progress bar animations on scroll

### 4. Quest Log (Timeline)
- Alternating timeline with center line (desktop)
- Quest status indicators (Completed/Active/Upcoming)
- Type-colored entries (education/training/freelance/role)
- Diamond markers on timeline

### 5. Comms Channel (Contact)
- Direct email display with copy functionality
- Social media links with magnetic hover effect
- HUD-decorated contact panel

### 6. Navigation
- Game menu naming (Missions/Stats/Quest Log/Comms)
- Active section tracking with glowing indicators
- Hide on scroll down, show on scroll up
- Full-screen mobile overlay menu

## Non-Functional Requirements

| Requirement | Target |
|------------|--------|
| First Contentful Paint | < 1.5s |
| Lighthouse Performance | > 90 |
| Accessibility | WCAG 2.1 AA |
| Browser Support | Chrome, Firefox, Safari, Edge (latest 2) |
| Mobile Support | iOS Safari, Chrome Android |
| SEO | Proper meta tags, OpenGraph, semantic HTML |

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Custom CSS
- **Animation**: Framer Motion
- **3D**: Three.js + React Three Fiber
- **Fonts**: Google Fonts (Orbitron, Exo 2, JetBrains Mono)
- **Deployment**: Vercel (planned)

## Design Theme

Cyberpunk/Sci-Fi game interface:
- Deep navy backgrounds with subtle grid pattern
- Neon accent colors (cyan, magenta, green, gold)
- HUD corner decorations on key elements
- Animated gradient borders
- XP progress bars
- Glitch text effects
- Scanline overlay for retro CRT feel