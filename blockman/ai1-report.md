# AI-1 Scout Report — Round 79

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
- `blockman/bedwars/` & `blockman/parkour/` — Mode-specific assets and logic.

## Hotspots
1. `blockman/index.html` — Large monolithic file handling multiplayer sync, chunk generation, inventory, and rendering; prone to absolute path fetches (`/players.json`, `/blocks.json`) causing 404 network warnings.
2. Root Android landing pages (`BlockWorldGO.html` & `BlockWorldGO-Android13.html`) — Referencing missing APK download paths (`download/BlockWorldGO.apk` and `download/Luanti.apk`).
3. `blockman/blockman-go-map-template/` — Heavy asset directory (30 MB) accounting for nearly 40% of repo assets.

## Tickets
1. [P1] `blockman/index.html`: Absolute path fetches for multiplayer sync configurations (`/players.json`, `/blocks.json`) → `blockman/index.html:2540` → owner AI-3 Gameplay
2. [P2] Root Android pages: Broken APK download links in landing pages → `BlockWorldGO.html` & `BlockWorldGO-Android13.html` → owner AI-4 UI
3. [P2] `blockman/games.html`: Missing secondary validation on launcher card button states → `blockman/games.html` → owner AI-4 UI
4. [P1] `blockman/gui`: Uncompressed / large GUI assets impacting mobile load time → `blockman/gui/` → owner AI-5 Assets/Perf

## Size snapshot (Top folders by MB)
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/engine`: 2.1 MB
- `blockman/sounds`: 1.5 MB
- `blockman/items`: 1.5 MB
- `blockman/bedwars`: 1.3 MB
- `blockman/parkour`: 84 KB
