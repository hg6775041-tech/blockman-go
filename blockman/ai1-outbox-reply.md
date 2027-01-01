# Repo map — Round 91 (AI-1 Scout)

- `blockman/index.html` (196 KB) — Main hub / sandbox game launcher & voxel editor.
- `blockman/games.html` (7.7 KB) — Game modes list (BedWars, Parkour, TNT Tag, etc.).
- `blockman/bedwars.html` (120 KB) — BedWars action game mode.
- `blockman/parkour.html` (104 KB) — Parkour obstacle game mode.
- `blockman/tnt-tag.html` (34.5 KB) — TNT Tag multiplayer/arcade game mode.
- `blockman/gui/` (23 MB) — UI overlay images, icons, and menus.
- `blockman/blockman-go-map-template/` (30 MB) — Default map templates and assets.
- `blockman/textures/` (5.5 MB) — Voxel block textures.
- `blockman/sky/` (4.2 MB) — Skyboxes and environment maps.
- `blockman/items/` (1.5 MB) — Item icons and models.
- `blockman/sounds/` (1.5 MB) — Sound effects.

## Hotspots
1. `blockman/index.html`: Large monolithic file handling UI, Three.js world, inventory, and mobile controls; frequent source of layout overlap or touch event conflicts.
2. `blockman/bedwars.html`: Complex game logic with shop, upgrades, and audio that can throw runtime exceptions on rapid clicks or asset missing.
3. `blockman/games.html`: Links page pointing to various sub-modes; needs rigorous verification that all game mode paths resolve correctly.

## Tickets
1. `[P0] games: missing apk download target references → blockman/games.html:45 → owner AI-3`
2. `[P1] index: mobile touch joystick overlay overflow on small screen 360x640 → blockman/index.html:1200 → owner AI-4`
3. `[P1] bedwars: shop audio asset fallback missing when sound fails to load → blockman/bedwars.html:850 → owner AI-3`

## Size snapshot (top folders in `blockman/`)
- `blockman/blockman-go-map-template`: ~30 MB
- `blockman/gui`: ~23 MB
- `blockman/textures`: ~5.5 MB
- `blockman/sky`: ~4.2 MB
- `blockman/engine`: ~2.1 MB
- `blockman/recipes`: ~1.8 MB
- `blockman/items`: ~1.5 MB
- `blockman/sounds`: ~1.5 MB
- Total `blockman/` size: ~74 MB (well under 100 MB limit).
