# AI-1 Scout Report — Repo Cartographer (Round 4)

## Repo Map
- `blockman/index.html` — Voxel sandbox game (190 KB, 136+ blocks, inventory, crafting, survival).
- `blockman/parkour.html` — Parkour game with 100 levels, feel/tokens, and world map (104 KB).
- `blockman/bedwars.html` — BedWars 4v4 game with team bots, shop, and bed defense (116 KB).
- `blockman/tnt-tag.html` — TNT Tag mini-game arena (32 KB).
- `blockman/bedwars-whitebox.html` — BedWars whitebox test harness (24 KB).
- `blockman/games.html` — Central game menu linking all game modes (8 KB).
- `index.html` (root) — Android APK download landing page (links to external/missing APKs).
- `blockman/engine/` — Three.js and core engine loaders (2.1 MB).
- `blockman/textures/` & `textures-bg/` — 64px Minecraft texture packs (6 MB total).
- `blockman/gui/` — GUI assets, icons, hud elements (23 MB).
- `blockman/sky/` — Skybox and moon phase textures (4.2 MB).
- `blockman/sounds/` — Sound effects and ambient audio (1.5 MB).
- `blockman/items/` & `recipes/` — Item sprites and crafting recipes (3.3 MB total).

## Hotspots
1. Root `index.html` — Contains broken download links pointing to non-existent `download/BlockWorldGO.apk` and `download/Luanti.apk`, and an external preview link that can 404 offline.
2. `blockman/games.html` — Menu works correctly, but uses static relative paths; ensure all modes load cleanly without 404 assets.
3. `blockman/gui/` (23 MB) — Largest asset folder; verify all referenced HUD and menu icons exist.

## Tickets
1. `[P0] landing: Root index.html links to missing local APK paths (download/BlockWorldGO.apk, download/Luanti.apk) → index.html:26-28 → owner AI-3`
2. `[P1] assets: Verify all icons referenced in bedwars.html and parkour.html exist in blockman/gui/ and item folders → blockman/games.html → owner AI-2`
3. `[P2] mobile: Check mobile viewport scaling and overflow on 360x640 screens for games.html and sub-pages → blockman/games.html → owner AI-4`

## Size Snapshot (Top Folders)
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/items`: 1.5 MB
- `blockman/sounds`: 1.5 MB
- `blockman/bedwars`: 1.3 MB
- Total `blockman/` folder: ~73 MB (well under the 100 MB limit).
