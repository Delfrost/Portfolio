# Game menu visual direction

This records the original main-menu direction and artwork. See `game-world.md` for the subsequent standalone destination screens and camera transitions.

The references establish three useful elements: arcade identity, an atmospheric analog workstation, and the vertical selection list of a narrative game. The resulting portfolio is a warm developer hideout: amber light, olive shadows, pale paper typography, condensed title lettering, restrained CRT texture, and persistent environment artwork.

UI/UX Pro Max's initial portfolio system returned a generic minimal portfolio, so it was not applied. A narrower HUD style search returned `hud-sci-fi-fui` and `cyberpunk-ui`; their keyboard access, optional scanlines, contrast, and reduced-motion requirements informed the implementation. The reference images determine the warm palette rather than the search's neon color suggestions.

The home screen prioritizes game projects. The current destinations use distinct physical interfaces inside the same environment; project details continue the palette. Camera travel and lightweight prop animations use transform/opacity. All environmental motion can be disabled, and system reduced-motion preferences take precedence. Sound is synthesized with the existing Web Audio helper and is off by default.

## Asset provenance

Tool: built-in `image_gen.imagegen`, not the CLI.

Original: `public/images/developer-hideout.png`.
Runtime asset: `public/images/developer-hideout.webp`, converted with the existing Sharp dependency at quality 88.

Final generation prompt:

> Use case: stylized-concept. Create one ultra-wide cinematic 16:9 background environment artwork for a game developer portfolio main menu. No text, no typography, no logos, no UI. A beautifully detailed atmospheric 3D game-rendered abandoned cozy analog game development workshop at dusk, warm amber and olive palette, deep charcoal shadows, dusty sunlight shafts through tall slatted industrial window on far right. Composition: LEFT THIRD is dark mostly empty plaster wall in shadow, for readable menu overlay. RIGHT TWO THIRDS feature a wooden desk with chunky 1980s CRT computer showing soft blank pale sage green screen, a second smaller CRT showing warm amber screen, old keyboard, game controller, loose cables, small potted plant, cassette tapes, pinboard with illegible papers, shelving full of books and electronics. A rolling chair half tucked under desk. Rich weathered tactile materials, realistic lighting, volumetric dust, subtle film grain, beautifully art directed AAA indie survival-game main menu aesthetic, painterly realism, no people. Main CRT focal point at x=70%, y=50%. Camera wide shot eye-level slightly above desk, with foreground silhouettes and deep layered environment. Restrained luminous amber highlights against dark green-gray shadows. Image fills entire frame edge to edge, no border.
