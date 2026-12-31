# AI-1 Scout Report — Round 81

## Repo map
- `blockman/index.html` — Main landing / hub / room browser & 3D sandbox preview (191.5 KB)
- `blockman/games.html` — Arcade games lobby list & launcher (7.6 KB)
- `blockman/bedwars.html` — BedWars minigame mode (116.9 KB)
- `blockman/parkour.html` — Parkour minigame mode (101.5 KB)
- `blockman/tnt-tag.html` — TNT Tag minigame mode (33.7 KB)
- `blockman/engine/` — Core game engines, physics, rendering, audio helper (1.87 MB)
- `blockman/gui/` — GUI layouts, textures, icons, mobile controls (21.59 MB)
- `blockman/textures/` — Minecraft voxel textures, terrain atlas, blocks (3.57 MB)
- `blockman/sky/` — Skybox and environment cubemaps (4.15 MB)
- `blockman/sounds/` — Sound effects and audio assets (1.24 MB)
- `blockman/items/` & `blockman/hotbar/` — Item icons and inventory hud (0.95 MB)
- `blockman/blockman-go-map-template/` — Map template and world data (8.24 MB)

## Hotspots
1. `blockman/bedwars.html` — Complex shop state, multi-player simulation logic, canvas/UI overlays.
2. `blockman/gui/` — Large folder containing mobile d-pads, joystick controls, and UI assets (21.59 MB).
3. `blockman/index.html` — Large monolithic entry point handling auth, room list, settings, profile, and 3D preview.

## Tickets
1. [P1] games: Missing APK download files referenced in root HTML files → BlockWorldGO.html:120 → owner AI-2
2. [P2] gui: Touch control button tap targets below 44px on mobile viewports → blockman/parkour.html → owner AI-4
3. [P2] bedwars: Audio context initialization / shop button touch event handling in bedwars shop → blockman/bedwars.html → owner AI-3

## Size snapshot (Top folders in blockman/)
1. `gui/`: 21.59 MB
2. `blockman-go-map-template/`: 8.24 MB
3. `sky/`: 4.15 MB
4. `textures/`: 3.57 MB
5. `engine/`: 1.87 MB
6. `sounds/`: 1.24 MB
7. `bedwars/`: 1.19 MB
Total blockman folder size is well under 100 MB.
