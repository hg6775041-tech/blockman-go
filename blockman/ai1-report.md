# AI-1 Scout Report (Round 68)

## Repo map
- `blockman/index.html` — Main sandbox gameplay entry point (block building, world navigation).
- `blockman/games.html` — Hub game selector menu linking to game modes.
- `blockman/bedwars.html` — BedWars tactical team multiplayer-style mode.
- `blockman/parkour.html` — Parkour obstacle course jumping challenge mode.
- `blockman/tnt-tag.html` — TNT Tag fast-paced elimination arcade mode.
- `blockman/textures/` — Minecraft-style block and entity texture sheets.
- `blockman/items/` — Icon sprites and items inventory assets.
- `blockman/sky/` — Cubemap skybox image sets for environmental lighting.
- `blockman/sounds/` — Sound effects (audio triggers for gameplay actions).
- `blockman/gui/` — UI icons, buttons, menus, and layout overlay graphics (~20.5 MB).
- `blockman/engine/` — Core game engine modules and physics/controls helper libraries.
- `blockman/bedwars/` — BedWars-specific assets and scripts.

## Hotspots
- `blockman/index.html` — Complex monolithic sandbox script containing rendering, controls, UI, and inventory logic.
- `blockman/games.html` — Landing hub menu that controls routing to all modes.
- `blockman/gui/` — Large folder footprint (~20.5 MB) containing many interface assets that must be verified for responsiveness and mobile tap targets.

## Size snapshot (top folders by size)
1. `blockman/` — ~43.5 MB total
2. `blockman/gui/` — ~20.6 MB
3. `blockman/blockman-go-map-template` — ~7.8 MB
4. `blockman/sky/` — ~4.0 MB
5. `blockman/textures/` — ~3.4 MB
6. `blockman/engine/` — ~1.8 MB
7. `blockman/sounds/` — ~1.2 MB
8. `blockman/bedwars/` — ~1.1 MB
9. `blockman/items/` — ~0.8 MB
10. `blockman/lang/` — ~0.6 MB

## Tickets
1. `[P1] gui: Mobile viewports (< 400px width) may experience UI overlap or tap targets below 44px on hud elements → blockman/index.html:1 → owner AI-4`
2. `[P2] bedwars: BedWars audio or shop assets referenced dynamically need runtime verification against 404 errors → blockman/bedwars.html:1 → owner AI-2`
3. `[P1] gameplay: Sandbox inventory item placement or touch controls may have edge-case interaction glitches on mobile drag/drop → blockman/index.html:1 → owner AI-3`
4. `[P2] assets: Large GUI asset footprint requires careful bundle size tracking to remain safely under 100 MB repo limit → blockman/gui/ → owner AI-5`
