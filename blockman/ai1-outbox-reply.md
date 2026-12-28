# AI-1 Scout Report — Round 56

## Repo Map

- `./blockman/` (~45.6 MB) — Main game root and entry points.
  - `games.html` (7.6 KB) — Hub menu linking to all game modes.
  - `index.html` (191.4 KB) — Sandbox voxel world (60+ blocks, crafting, inventory, multiplayer).
  - `bedwars.html` (116.3 KB) — BedWars 4v4 mode (Elves War map, shop, bots).
  - `parkour.html` (101.5 KB) — Parkour mode (100 levels + map world).
  - `tnt-tag.html` (32.8 KB) — TNT Tag minigame arena.
- `./blockman/gui/` (21.59 MB) — GUI assets, HUD overlays, buttons, icons.
- `./blockman/blockman-go-map-template/` (8.24 MB) — Map template and world assets.
- `./blockman/sky/` (4.15 MB) — Skyboxes and cubemap textures.
- `./blockman/textures/` (3.57 MB) — Block textures (Minecraft look).
- `./blockman/engine/` (1.87 MB) — Core engine and helper scripts.
- `./blockman/sounds/` (1.24 MB) — Audio clips for actions, damage, blocks.
- `./blockman/bedwars/` (1.19 MB) — BedWars assets and scripts.
- `./blockman/items/` (0.86 MB) — Item icons and models.
- `./blockman/lang/` (0.62 MB) — Localization JSON files.
- `./blockman/settings/` (0.29 MB) — Game settings and config files.
- `./blockman/models/` (0.13 MB) — 3D models and GLTF data.
- `./blockman/recipes/` (0.13 MB) — Crafting recipes.
- `./blockman/hotbar/` (0.09 MB) — Hotbar and slot UI.
- `./blockman/parkour/` (0.07 MB) — Parkour level data.
- `./blockman/fonts/` (0.06 MB) — Fonts.
- Root files: `BlockWorldGO.html` (2.1 KB) and `BlockWorldGO-Android13.html` (1.9 KB) — Landing pages linking to APKs and browser sandbox (`blockman/index.html`).

## Hotspots

1. Root landing pages reference `download/BlockWorldGO.apk` and `download/Luanti.apk`, but the `download/` directory does not exist in the repo (dead link / missing artifact).
2. `blockman/bedwars.html` and `blockman/index.html` — Complex single-file apps where UI scaling on mobile (360x640) can overflow or have touch targets below 44px.
3. Audio contexts / autoplay policies in `bedwars.html` and `tnt-tag.html` — May throw console warnings or errors if audio plays before user interaction.

## Tickets

[P1] gui: Root landing pages reference missing APK files in download/ folder → `BlockWorldGO.html:15` → owner AI-5
[P2] ui: Mobile viewport touch targets and padding on small screens (360x640) → `blockman/games.html` and game HUDs → owner AI-4
[P2] bedwars: Audio initialization before user gesture warning in console → `blockman/bedwars.html` → owner AI-3

## Size Snapshot

- `blockman`: 45.60 MB
- `.git`: 29.24 MB
- `agents`: 5.57 MB
- `blockman/gui`: 21.59 MB
- `blockman/blockman-go-map-template`: 8.24 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
