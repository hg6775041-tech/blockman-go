# AI-1 Scout Report — Round 3

## Repo Map
- `blockman/index.html` (~194 KB) — Sandbox voxel world & game engine.
- `blockman/games.html` (~6.5 KB) — Main menu hub linking Parkour, BedWars, and Sandbox.
- `blockman/bedwars.html` (~117 KB) — BedWars 4v4 game mode.
- `blockman/parkour.html` (~103 KB) — Parkour obstacle course.
- `blockman/tnt-tag.html` (~32 KB) — TNT Tag minigame.
- `blockman/engine/` (~1.87 MB) — Modular engine scripts.
- `blockman/gui/` (~21.4 MB) — GUI assets, inventory icons, menus.
- `blockman/textures/` (~3.57 MB) — Voxel textures.
- `blockman/sky/` (~4.15 MB) — Skyboxes.
- `blockman/sounds/` (~1.24 MB) — Audio FX.

## Hotspots
1. Landing pages reference missing APK files (`download/BlockWorldGO.apk`).
2. Mobile UI touch targets and responsive scaling across HTML games.
3. Asset folder sizes (`gui/` and `sky/`).

## Tickets
1. [P1] `downloads`: Missing APK files referenced in landing pages → `BlockWorldGO.html` → owner AI-5 Assets/Perf
2. [P1] `ui`: Verify 360x640 mobile touch targets and overflow → `blockman/games.html` → owner AI-4 UI
3. [P2] `cleanup`: Check unreferenced design files → `design/difficulty-report.md` → owner AI-5 Assets/Perf

## Size Snapshot
1. `blockman/gui/`: 21.40 MB
2. `blockman/blockman-go-map-template/`: 8.24 MB
3. `blockman/sky/`: 4.15 MB
4. `blockman/textures/`: 3.57 MB
5. `blockman/sounds/`: 1.24 MB
6. `blockman/engine/`: 1.87 MB
