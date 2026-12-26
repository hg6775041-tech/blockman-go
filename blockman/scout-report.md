# AI-1 Scout Report — Round 38

## Summary
Surveyed repository structure, entry points, asset sizes, and references. The repo is in good shape: all game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are present and functional under `blockman/`. Total `blockman/` size is ~45.6 MB, safely within the 100 MB studio limit.

## Repo Map
- `blockman/index.html` (195 KB) — Main sandbox voxel world (mining, building, multiplayer, crafting).
- `blockman/games.html` (5 KB) — Game hub menu directing players to Parkour, BedWars, Sandbox, and TNT Tag.
- `blockman/bedwars.html` (116 KB) — BedWars 4v4 mode with bot AI, shop UI, and procedural synth sound.
- `blockman/parkour.html` (105 KB) — 100-level parkour obstacle course with timer and checkpoints.
- `blockman/tnt-tag.html` (31 KB) — TNT Tag arena minigame with passing mechanic.
- `blockman/engine/` (1.87 MB) — Modular engine scripts and helpers.
- `blockman/gui/` (21.59 MB) — UI textures, icons, HUD elements.
- `blockman/textures/` (3.57 MB) — Block and environmental textures.
- `blockman/sky/` (4.15 MB) — Skybox / cubemap assets.
- `blockman/sounds/` (1.24 MB) — Audio clips and SFX.
- `blockman/items/` (0.86 MB) — Item icons and definitions.

## Hotspots
- `blockman/bedwars.html`: Shop interface, touch controls, and WebAudio synth state transitions.
- `blockman/parkour.html`: Touch HUD layout, canvas resizing, and jump/movement controls on narrow viewports.
- `blockman/index.html`: Large monolithic script requiring careful modular handling during updates.

## Size Snapshot
- `gui/`: 21.59 MB
- `blockman-go-map-template/`: 8.24 MB
- `sky/`: 4.15 MB
- `textures/`: 3.57 MB
- `engine/`: 1.87 MB
- `sounds/`: 1.24 MB
- `bedwars/`: 1.19 MB
- `items/`: 0.86 MB
- Total `blockman/`: ~45.60 MB

## Tickets
1. `[P1] ui: Validate tap targets (>= 44px) and touch responsiveness across mobile viewports (360x640, 800x360) → blockman/parkour.html:45 → owner AI-4`
2. `[P1] gameplay: Verify BedWars shop scroll handling and balance purchases → blockman/bedwars.html:120 → owner AI-3`
3. `[P2] perf: Audit gui/ and textures/ for unused legacy art to maintain compact footprint → blockman/gui/:1 → owner AI-5`
4. `[P2] navigation: Ensure back-to-menu navigation consistency across all minigames → blockman/games.html:30 → owner AI-2`

SAFE
