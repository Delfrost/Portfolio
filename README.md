# Behind the Play — Anant Vijay

A game developer portfolio presented as a cinematic hideout with six destination screens. Built with the existing Next.js App Router, React, TypeScript, Tailwind and Framer Motion setup. No new runtime dependencies.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3002. The development server uses Webpack, matching the production build, because Turbopack's CSS worker failed in the local Windows environment.

```sh
npm run build
npm start
npm test
npx tsc --noEmit
```

## Structure

- `app/(menu)/layout.tsx`: persistent room and main-menu layout.
- `app/(menu)/[screen]/page.tsx`: validated, statically generated destination pages and metadata.
- `components/game/GameMenu.tsx`: room camera, main menu, shared preferences and keyboard controls.
- `components/game/GameDestination.tsx`: destination navigation, scene arrival and focus.
- `components/game/ProjectDesktop.tsx`: CRT file explorer, search, folders and project inspector.
- `components/game/GameScreens.tsx`: personnel dossier, skill drawers, field journal, contact radio and settings console.
- `lib/game-menu.ts`: typed routes, camera geometry, legacy fragment resolution and keyboard wrapping.
- `app/game-world.css`: destination styling, hardware surfaces and motion graphics.
- `components/ui/GameScreenOverlay.tsx`: shared sound and scanline preferences; tolerates blocked browser storage.
- `app/projects/[id]/page.tsx`: statically generated project details, using the same visual language.
- `Data/*.json`: existing project, skills, and timeline content remains the source of truth.
- `public/images/developer-hideout.webp`: optimized environment artwork (approximately 232 KB). The PNG is retained as the original asset.

The destinations have real routes: `/projects`, `/about`, `/skills`, `/experience`, `/contact`, and `/options`. Browser Back/Forward and direct links work; legacy fragment links redirect to their corresponding screens. Selecting Projects zooms into the PC, where projects appear as selectable files with a preview and a link to their detail page. Games are selected initially. Email links open the visitor's mail application; there is no mail backend.

## Controls and accessibility

- Up / Down: move through the focused menu; Enter: open the selection.
- Escape: return to the main menu. 1–7: jump to a screen.
- M: toggle interface audio. T: toggle scanlines.
- Options: sound, scanlines, and ambient motion preferences, including camera transitions.
- Tab navigation, a skip link, focus indicators, and system reduced-motion support are included. Shortcuts ignore editable fields and modifier combinations.
- Destination navigation wraps on smaller screens. Physical interfaces stack on phones and use natural document scrolling; desktop screens keep the global controls available.

## Verification

Twelve Vitest tests cover filtering, route/fragment resolution, keyboard wrapping, PC focal-point geometry and camera bounds. The production browser checks cover destination routes, project files/search, drawers, checkpoints, radio channels, history, preferences, reduced motion, legacy links, storage failures and responsive layouts. Browser QA artifacts are stored outside the source tree.

## Artwork

Generated with the built-in ImageGen tool. The full environment prompt and visual direction are recorded in `design-system/game-menu.md`.

The new [Canva concept](https://canva.link/4kl0336kjmkavyz) and destination architecture are documented in `design-system/game-world.md`.
