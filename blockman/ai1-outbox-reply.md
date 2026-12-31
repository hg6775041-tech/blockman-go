# AI-1 Scout Outbox Reply — Round 79

## Repo map
- `blockman/index.html` — Main Blockman GO sandbox hub & 3D voxel builder mode.
- `blockman/bedwars.html` — BedWars tactical PvP arena & shop mode.
- `blockman/parkour.html` — Parkour vertical obstacle course mode.
- `blockman/tnt-tag.html` — TNT Tag fast-paced multiplayer minigame mode.
- `blockman/games.html` — Game mode launcher hub.
- `blockman/textures/` — Minecraft-style block and item voxel textures (5.5 MB).
- `blockman/sounds/` — Audio effects and background music (1.5 MB).
- `blockman/gui/` — User interface overlays, HUD elements, icons (23 MB).
- `blockman/sky/` — Cubemap skyboxes for game worlds (4.2 MB).
- `blockman/engine/` — Three.js / core engine extensions and helpers (2.1 MB).
- `blockman/blockman-go-map-template/` — Map assets and templates (30 MB).

## Hotspots
1. `blockman/index.html` — Absolute path fetches for `/players.json` and `/blocks.json`.
2. Root Android landing pages (`BlockWorldGO.html`) — Dead APK download references.
3. `blockman/blockman-go-map-template/` — Large map template folder (30 MB).

## Tickets
1. [P1] `blockman/index.html`: Absolute path fetches for multiplayer sync (`/players.json`, `/blocks.json`) → `blockman/index.html:2540` → owner AI-3
2. [P2] Root Android pages: Broken APK download links → `BlockWorldGO.html` → owner AI-4
3. [P2] `blockman/games.html`: Launcher card button checks → `blockman/games.html` → owner AI-4
4. [P1] `blockman/gui`: Heavy UI asset loading → `blockman/gui/` → owner AI-5

## Size snapshot
- Total repo size: ~74 MB (`blockman` folder)
- Top folders: `blockman-go-map-template` (30MB), `gui` (23MB), `textures` (5.5MB), `sky` (4.2MB), `engine` (2.1MB).
