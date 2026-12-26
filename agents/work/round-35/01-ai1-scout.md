# AI-1 Scout — Repo Cartographer — Round 35

# AI-1 Scout — Repo Cartographer Report

## Summary
Completed cartography of the repository, mapping entry points, shared folders, folder sizes, and checking for broken references/links across all HTML pages. Opened prioritized tickets for the team.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md`.
- No game code was modified (Scout role).

## Checks
- `node -e` scripts checking asset and script references across `index.html`, `parkour.html`, `bedwars.html`, `tnt-tag.html`, and `games.html` returned zero missing references (`exit 0`).
- Folder size analysis completed successfully.

## Repo map
- `blockman/index.html` — Sandbox Voxel World (60+ blocks, inventory, crafting, multiplayer).
- `blockman/parkour.html` — Parkour game with 100 levels and map world.
- `blockman/bedwars.html` — BedWars 4v4 Elves War minigame with shop and bots.
- `blockman/tnt-tag.html` — TNT Tag arena minigame.
- `blockman/games.html` — Main landing page / game selector menu.
- `blockman/engine/` — Core game engine, physics, voxel rendering, controls.
- `blockman/textures/` — Block and item textures (PNG, etc.).
- `blockman/gui/` — GUI assets, icons, menus, mobile touch controls.
- `blockman/sounds/` — Audio effects and ambient sounds.
- `blockman/items/` & `blockman/sky/` — Item models and skyboxes/cubemaps.

## Hotspots
- `blockman/bedwars.html` — Complex multiplayer simulation with bots, shop, and bed state tracking.
- `blockman/index.html` — Large sandbox monolith handling rendering, chunk generation, and inventory UI.
- `blockman/gui/` — Heavy asset folder (~21.6 MB).

## Tickets
1. `[P1] gui: High memory footprint in gui/ folder (21.6 MB) with potential redundant or uncompressed assets → blockman/gui/ → owner AI-5`
2. `[P1] bedwars: BedWars bot pathfinding and bed destruction collision edge cases under heavy load → blockman/bedwars.html → owner AI-3`
3. `[P2] ui: Mobile viewport overflow check needed for small screens (360x640) on bedwars shop & parkour level select → blockman/parkour.html → owner AI-4`
4. `[P2] assets: Verify audio fallback handling for missing mp3 cues in tnt-tag and parkour → blockman/tnt-tag.html → owner AI-2`

## Size snapshot (Top folders in blockman/)
1. `gui/` — 21.59 MB
2. `blockman-go-map-template/` — 8.24 MB
3. `textures/` — 3.57 MB
4. `sky/` — 4.15 MB
5. `engine/` — 1.87 MB
6. `sounds/` — 1.24 MB
7. `bedwars/` — 1.19 MB
8. `items/` — 0.86 MB
