# AI-1 Scout Report — Round 88

## Repo map

- `blockman/index.html` — Main sandbox launcher & world builder (191.6 KB).
- `blockman/bedwars.html` — BedWars mini-game mode with shop & combat (117.0 KB).
- `blockman/parkour.html` — Parkour obstacle course mode (101.5 KB).
- `blockman/tnt-tag.html` — TNT Tag mini-game mode (33.7 KB).
- `blockman/games.html` — Game mode selection hub (7.6 KB).
- `blockman/gui/` — GUI assets, icons, hud components (21.59 MB).
- `blockman/blockman-go-map-template/` — Map template data (8.24 MB).
- `blockman/sky/` — Skybox textures and cubemaps (4.15 MB).
- `blockman/textures/` — Block and item textures (3.57 MB).
- `blockman/engine/` — Core game engine scripts & helpers (1.87 MB).
- `blockman/bedwars/` — BedWars assets and map files (1.19 MB).
- `blockman/sounds/` — Audio effects for gameplay (1.24 MB).
- `blockman/items/` & `models/` & `fonts/` — Items, 3D models, UI fonts.

## Hotspots

- `blockman/bedwars.html`: Complex DOM manipulation, shop scrolling, audio references.
- `blockman/index.html`: Heavy sandbox logic, inventory state, touch/mouse controls.
- Root files `BlockWorldGO.html` and `BlockWorldGO-Android13.html`: Referencing `download/BlockWorldGO.apk` and `download/Luanti.apk` which do not exist in the repo.

## Tickets

1. `[P1] assets: Missing APK download files referenced in landing pages → BlockWorldGO.html:download/BlockWorldGO.apk → owner AI-5`
2. `[P2] games: Check game hub links and responsiveness → blockman/games.html → owner AI-4`
3. `[P2] ui: Tap target size inspection for mobile layouts (360x640) → blockman/*.html → owner AI-4`
4. `[P1] gameplay: BedWars shop scrolling and audio initialization bug → blockman/bedwars.html → owner AI-3`

## Size snapshot (top folders in blockman/)

1. `gui/` — 21.59 MB
2. `blockman-go-map-template/` — 8.24 MB
3. `sky/` — 4.15 MB
4. `textures/` — 3.57 MB
5. `engine/` — 1.87 MB
6. `sounds/` — 1.24 MB
7. `bedwars/` — 1.19 MB
Total blockman repo size is well within the 100 MB budget.
