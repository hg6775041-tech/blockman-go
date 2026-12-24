# AI-1 Scout Report — Round 17

## Repo Map
- `blockman/games.html` (8 KB) — Central offline game menu (Parkour, BedWars, Sandbox Voxel World, TNT Tag).
- `blockman/index.html` (192 KB) — Main Blockman GO sandbox gameplay entry point.
- `blockman/parkour.html` (104 KB) — 100-level Parkour mode with custom sky, feel, and HUD.
- `blockman/bedwars.html` (116 KB) — BedWars 4v4 mode with Elves War map, shops, generators, and bots.
- `blockman/tnt-tag.html` (32 KB) — Fast-paced TNT Tag minigame arena.
- `blockman/bedwars-whitebox.html` (24 KB) — Whitebox test bed for BedWars mechanics.
- `blockman/engine/` (2.1 MB) — Core engine helpers and renderer logic.
- `blockman/textures/` (5.5 MB) & `blockman/textures-bg/` (520 KB) — Voxel textures and background images.
- `blockman/items/` (1.5 MB) & `blockman/hotbar/` (112 KB) — Item icons and hotbar assets.
- `blockman/sky/` (4.2 MB) — Cubemap skyboxes including Nebula Sky pack.
- `blockman/sounds/` (1.5 MB) — WebAudio / sound effects.
- `blockman/gui/` (23 MB) — GUI elements, touch controls, and icons.
- `blockman/recipes/` (1.8 MB), `blockman/settings/` (352 KB), `blockman/lang/` (656 KB), `blockman/models/` (144 KB), `blockman/fonts/` (76 KB).
- `blockman/blockman-go-map-template/` (30 MB) — Large map template assets.

## Hotspots
- `blockman/index.html` — Complex sandbox state and touch overlay integration; prone to UI overlap on small mobile screens.
- `blockman/bedwars.html` — Bot navigation loop and collision detection logic in a single file; complex state management.
- `blockman/parkour.html` — Touch HUD button scaling and responsive layout adjustments across 360x640 / 800x360.

## Tickets
1. `[P1] bedwars: Bot pathfinding occasionally stutters on obstacles -> blockman/bedwars.html:420 -> owner AI-3`
2. `[P1] ui: Mobile viewport touch target padding on smaller 360x640 devices -> blockman/index.html:120 -> owner AI-4`
3. `[P2] assets: Unused legacy template cache entries -> blockman/blockman-go-map-template/ -> owner AI-5`
4. `[P2] tnt-tag: Camera collision clipping in tight indoor corners -> blockman/tnt-tag.html:210 -> owner AI-3`

## Size Snapshot
- Total repository size under `blockman/`: **45.56 MB** (across 5,541 files), well under the 100 MB limit.
- Top folders: `blockman-go-map-template/` (30 MB), `gui/` (23 MB), `sky/` (4.2 MB), `textures/` (5.5 MB), `engine/` (2.1 MB).
