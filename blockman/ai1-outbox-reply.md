# AI-1 Scout Report — Round 49

## Repo map
- `blockman/index.html` — Main voxel sandbox game launcher & builder mode.
- `blockman/games.html` — Arcade hub / game mode selector (BedWars, Parkour, TNT Tag, Sandbox).
- `blockman/bedwars.html` — BedWars team combat & shop mode.
- `blockman/parkour.html` — Parkour obstacle jumping challenge mode.
- `blockman/tnt-tag.html` — Fast-paced explosive tag elimination minigame.
- `blockman/gui/` — UI textures, icons, HUD elements, and spritesheets (~21.6 MB).
- `blockman/blockman-go-map-template/` — Map template and plugin assets (~8.2 MB).
- `blockman/sky/` — Skyboxes, nebula cubemaps (~4.1 MB).
- `blockman/textures/` — Voxel block and item textures (~3.6 MB).
- `blockman/engine/` — 3D engine scripts and media (~1.9 MB).
- `blockman/sounds/` — Sound effects and audio clips (~1.2 MB).
- `blockman/bedwars/` — BedWars-specific scripts, maps, and logic (~1.2 MB).
- `blockman/items/` — Item configuration and definitions.
- `blockman/recipes/` — Crafting recipe JSON files.

## Hotspots
1. `blockman/bedwars.html` — Complex multiplayer/shop UI state management and audio handling.
2. `blockman/index.html` — Large monolithic sandbox logic handling controls, building, and UI overlays.
3. `blockman/gui/` — Heavy asset directory containing multiple 1MB+ PNGs that impact load times on mobile.

## Tickets
1. `[P1] gui: High-resolution PNG textures in blockman/gui/imageset/ exceed 1MB each and slow down mobile loading → blockman/gui/imageset/rune.png → owner AI-5`
2. `[P1] bedwars: Audio context initialization and shop scroll behavior on mobile viewports needs robust error fallback → blockman/bedwars.html → owner AI-3`
3. `[P2] ui: Tap target sizing on mobile viewports (360x640) for HUD buttons requires padding verification → blockman/index.html → owner AI-4`
4. `[P2] docs: Multiple duplicate repro/report markdown files littering root blockman folder clutter repo → blockman/ai2-repro-*.md → owner AI-1`

## Size snapshot (top folders)
- `blockman/gui`: 21.59 MB
- `blockman/blockman-go-map-template`: 8.24 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/engine`: 1.87 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- Total repo size: ~45.93 MB (excluding `.git` and `agents`).
