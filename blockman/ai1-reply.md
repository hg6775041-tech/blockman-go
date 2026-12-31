# AI-1 Scout Report — Round 82

## Repo map
- `BlockWorldGO.html` — Main landing / hub page for BlockWorld GO sandbox.
- `BlockWorldGO-Android13.html` — Android 13 specific entry point / launcher.
- `games.html` — Game mode selection portal (links to BedWars, Parkour, TNT Tag, Sandbox).
- `blockman/index.html` — Full Blockman GO sandbox gameplay mode.
- `blockman/bedwars.html` — BedWars minigame mode.
- `blockman/parkour.html` — Parkour challenge minigame mode.
- `blockman/tnt-tag.html` — TNT Tag minigame mode.
- `blockman/engine/` — Core game engine, rendering, networking, physics modules.
- `blockman/gui/` — GUI assets, HUD overlays, mobile dpad/buttons.
- `blockman/textures/`, `blockman/sky/`, `blockman/sounds/`, `blockman/items/` — Game media assets.

## Hotspots
- `BlockWorldGO.html` & `BlockWorldGO-Android13.html`: references to missing `download/BlockWorldGO.apk` and `download/Luanti.apk`.
- `blockman/games.html`: links to minigames need periodic verification for missing relative paths or parameters.
- `blockman/bedwars.html` & `blockman/parkour.html`: complex Three.js render loops and mobile touch controls prone to touch overlap or UI overflow on small viewports.

## Tickets
1. [P1] `landing`: Missing APK download links (`download/BlockWorldGO.apk`, `download/Luanti.apk`) → `BlockWorldGO.html` → owner AI-3 Gameplay
2. [P2] `gui`: Mobile dpad and touch controls layout overflow on 360x640 screens → `blockman/gui/` & game HTML files → owner AI-4 UI
3. [P2] `assets`: Unused duplicate asset folders and report files in root blockman directory cluttering maintenance → `blockman/` → owner AI-5 Assets/Perf

## Size snapshot
- `blockman/`: 45.62 MB
  - `gui/`: 21.59 MB
  - `blockman-go-map-template/`: 8.24 MB
  - `sky/`: 4.15 MB
  - `textures/`: 3.57 MB
  - `engine/`: 1.87 MB
  - `sounds/`: 1.24 MB
  - `bedwars/`: 1.19 MB
  - `items/`: 0.86 MB
  - `lang/`: 0.62 MB
- `.git/`: 30.37 MB
- `agents/`: 8.16 MB
