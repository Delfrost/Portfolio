# Destinations inside the hideout

The main menu stays intact. Its six destinations now have independent routes and interfaces built as objects from the same room.

| Route | Scene | Interaction |
| --- | --- | --- |
| `/projects` | CRT workstation | Project files, category folders, search, preview inspector, links to project details |
| `/about` | Personnel dossier | Paper biography and developer ID |
| `/skills` | Tool chest | Three selectable drawers with the existing skills as tool slots |
| `/experience` | Field journal | Selectable checkpoints with a full-page entry |
| `/contact` | Communication radio | Email and GitHub channels, copy address, real contact links |
| `/options` | Control console | Sound, CRT and motion switches with a live configuration readout |

## Canva reference

[Editable concept: Game developer portfolio website](https://canva.link/4kl0336kjmkavyz), design `DAHauJX8o3k`.

Canva generated a landscape concept featuring a green archive desktop, framed CRT, file preview and station navigation. It serves as a visual blueprint; the functioning destinations are implemented in Next.js. The Canva brief used generic placeholder content. Actual contact details and project data were kept in the repository.

The muted green screen, cream file icons, mechanical outlines and condensed type connect the concept to the original amber hideout. The personnel file and journal introduce warm paper; the tools, radio and settings use weathered green hardware. No new runtime dependencies or raster assets were needed.

## Motion and navigation

The `(menu)` route layout retains the room camera during Next.js navigation. Each scene has a focal point in the existing artwork. A 950 ms transform tween moves to that object; the interface arrives after 420 ms with a 520 ms opacity/translation transition. Projects focus on the actual PC screen. Returning home reverses the camera. Framer Motion replaces interrupted tweens without navigation timers or blocked input.

Additional motion is limited to a single CRT arrival sweep, drawer/tool entrances, a short journal-page reveal and a radio signal. Native media-query subscription handles reduced-motion changes while the page is open; the user's motion switch disables both camera transitions and prop animations. Preferences tolerate unavailable storage.

Destinations have real URLs, static output, page metadata, visible return links, browser history and keyboard navigation. Previous `/#projects`-style links continue to resolve. Mobile layouts use normal document scrolling and stack each physical interface without horizontal clipping.

## Implementation boundaries

- `app/(menu)/layout.tsx`: persistent experience boundary.
- `app/(menu)/[screen]/page.tsx`: validated route, metadata and existing content.
- `GameMenu`: room camera, global controls, preferences and main menu.
- `GameDestination`: scene navigation, arrival and focus.
- `ProjectDesktop`: file-browser state and project previews.
- `GameScreens`: dossier, workbench, journal, radio and settings.
- `lib/game-menu.ts`: typed routes, scene focal points and tested camera geometry.
- `app/game-world.css`: scoped destination/hardware styling.
