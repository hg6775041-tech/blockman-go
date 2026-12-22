# AI-1 Scout Report — Round 2

## Repo map
- `blockman/games.html` — Central game mode selector hub (Parkour, BedWars, Sandbox).
- `blockman/index.html` — Main Blockman GO sandbox voxel world & survival/creative engine.
- `blockman/parkour.html` — 100-level parkour challenge + map world.
- `blockman/bedwars.html` — BedWars 4v4 Elves War combat mode with bots, shop, and bed defense.
- `blockman/tnt-tag.html` — Fast-paced explosive tag minigame.
- `blockman/bedwars-whitebox.html` — Experimental/whitebox test environment for BedWars physics.
- `blockman/engine/` — Core voxel engine, rendering, controls, and physics helpers.
- `blockman/textures/`, `blockman/gui/`, `blockman/sky/`, `blockman/sounds/`, `blockman/items/`, `blockman/models/` — Asset repositories.
- `tools/` — Asset generators and extractors.

## Hotspots
- `blockman/games.html` omits `tnt-tag.html` from the visual card grid.
- `blockman/bedwars.html` and `blockman/parkour.html` share Three.js runtime.
- Large `blockman/gui/` folder (21.4 MB).

## Size snapshot
- `blockman/gui`: 21.40 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/engine`: 1.87 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- `blockman/items`: 0.86 MB
- Total `blockman/` size: **73 MB** (< 100 MB).

## Tickets
1. [P1] ui: Add TNT Tag card to `blockman/games.html` grid → `blockman/games.html:35` → owner AI-4 UI.
2. [P2] gameplay: Verify bot navigation in `blockman/bedwars.html` → `blockman/bedwars.html` → owner AI-3 Gameplay.
3. [P2] perf: Audit asset sizes in `blockman/gui/` → `blockman/gui/` → owner AI-5 Assets/Perf.
