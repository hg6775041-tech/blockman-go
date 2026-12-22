# AI-1 Scout Report — Round 3

## Repo Map
- `blockman/index.html` (~194 KB) — Sandbox voxel world & game engine (three.js, multiplayer, inventory, crafting).
- `blockman/games.html` (~6.5 KB) — Main menu hub linking Parkour, BedWars, and Sandbox.
- `blockman/bedwars.html` (~117 KB) — BedWars 4v4 game mode (Elves War map, shop, bots, bed defense).
- `blockman/parkour.html` (~103 KB) — Parkour obstacle course (100 levels, best times, map world).
- `blockman/tnt-tag.html` (~32 KB) — TNT Tag minigame.
- `BlockWorldGO.html` (~2.1 KB) — Landing page for APK downloads and web launcher.
- `blockman/engine/` (~1.87 MB) — Modular engine scripts, physics, audio, world generation.
- `blockman/gui/` (~21.4 MB) — GUI assets, inventory icons, menus.
- `blockman/textures/` (~3.57 MB) — Voxel textures (blocks, items, environment).
- `blockman/sky/` (~4.15 MB) — Skyboxes and environment textures.
- `blockman/sounds/` (~1.24 MB) — Audio FX and background sounds.
- `blockman/bedwars/`, `blockman/parkour/`, `blockman/items/`, `blockman/recipes/`, `blockman/lang/`, `blockman/settings/` — Game data and assets.
- `tools/` — Python extraction and asset generation utilities.

## Hotspots
1. `BlockWorldGO.html` & `BlockWorldGO-Android13.html` reference APK download links (`download/BlockWorldGO.apk`, `download/Luanti.apk`) which do not exist in the repository (dead download links).
2. Mobile UI touch targets and responsive scaling in `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`.
3. Asset memory usage (`gui/` at ~21.4 MB and `sky/` at ~4.15 MB) requires ongoing monitoring to stay under the 100 MB repo limit.

## Tickets
1. [P1] `downloads`: Missing APK files referenced in landing pages → `BlockWorldGO.html` → owner AI-5 Assets/Perf
2. [P1] `ui`: Verify 360x640 mobile touch targets and overflow across all game modes → `blockman/games.html` & `blockman/index.html` → owner AI-4 UI
3. [P2] `cleanup`: Remove or stub obsolete design files if unreferenced → `design/difficulty-report.md` → owner AI-5 Assets/Perf

## Size Snapshot (Top Folders by MB)
1. `blockman/gui/`: 21.40 MB
2. `blockman/blockman-go-map-template/`: 8.24 MB
3. `blockman/sky/`: 4.15 MB
4. `blockman/textures/`: 3.57 MB
5. `blockman/sounds/`: 1.24 MB
6. `blockman/bedwars/`: 1.19 MB
7. `blockman/engine/`: 1.87 MB
Total repo size is well within the 100 MB budget.
