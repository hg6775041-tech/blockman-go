# AI-1 Scout Repo Cartographer Report — Round 68

## Repo map
- `blockman/index.html` — Main sandbox block-building game mode entry point.
- `blockman/games.html` — Central game mode hub / menu.
- `blockman/bedwars.html` — BedWars team combat game mode.
- `blockman/parkour.html` — Parkour vertical jumping obstacle course.
- `blockman/tnt-tag.html` — TNT Tag arcade elimination mode.
- `blockman/gui/` — UI overlays, buttons, icons (~20.6 MB).
- `blockman/textures/` — Block textures (~3.4 MB).
- `blockman/sky/` — Cubemaps (~4.0 MB).
- `blockman/sounds/` — Audio effects (~1.2 MB).
- `blockman/engine/` — Core game engine helper scripts (~1.8 MB).

## Hotspots
- `blockman/index.html` — Large monolithic sandbox file handling gameplay, controls, and UI.
- `blockman/games.html` — Hub menu routing to all modes.
- `blockman/gui/` — Heavy GUI asset folder.

## Size snapshot (top folders)
1. `blockman/gui/` — ~20.6 MB
2. `blockman/blockman-go-map-template` — ~7.8 MB
3. `blockman/sky/` — ~4.0 MB
4. `blockman/textures/` — ~3.4 MB
5. `blockman/engine/` — ~1.8 MB
6. `blockman/sounds/` — ~1.2 MB
7. `blockman/bedwars/` — ~1.1 MB
8. `blockman/items/` — ~0.8 MB

## Tickets
1. `[P1] ui: Mobile viewport overflow and tap targets below 44px on game HUDs → blockman/index.html:1 → owner AI-4`
2. `[P2] bedwars: BedWars shop/audio resource reference checks → blockman/bedwars.html:1 → owner AI-2`
3. `[P1] gameplay: Sandbox block placement and touch handling edge cases → blockman/index.html:1 → owner AI-3`
4. `[P2] assets: GUI asset bundle size monitoring (under 100 MB repo limit) → blockman/gui/ → owner AI-5`
