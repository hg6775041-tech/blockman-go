# AI-1 Scout Report — Round 69

## Repo map
- `blockman/index.html` — Main sandbox / lobby / Blockman GO world entry point.
- `blockman/bedwars.html` — BedWars multiplayer/solo mini-game mode.
- `blockman/parkour.html` — Parkour obstacle course mini-game mode.
- `blockman/tnt-tag.html` — TNT Tag mini-game mode with pursuit mechanics.
- `blockman/games.html` — Game launcher hub linking to mode pages.
- `blockman/engine/` — Core sandbox engine, rendering, physics, and input controllers.
- `blockman/gui/` — UI components, menus, HUDs, and stylesheets (~21.59 MB).
- `blockman/textures/` & `blockman/sky/` & `blockman/sounds/` — Asset packs for Minecraft-style blocks, environment maps, and audio.
- `blockman/blockman-go-map-template/` — Map template assets (~8.24 MB).

## Hotspots
1. `blockman/index.html` — Monolithic sandbox logic, prone to viewport overflow and asset reference paths.
2. `blockman/bedwars.html` — Complex shop & audio sound effect references.
3. `blockman/parkour.html` — Cubemap texture references (`cubemap_0.png` to `cubemap_5.png`).

## Size snapshot (top folders in `blockman/`)
- `gui`: 21.59 MB
- `blockman-go-map-template`: 8.24 MB
- `sky`: 4.15 MB
- `textures`: 3.57 MB
- `engine`: 1.87 MB
- `sounds`: 1.24 MB
- `bedwars`: 1.19 MB
- `items`: 0.86 MB

## Tickets
- [P0] index: Absolute paths `/players.json` and `/blocks.json` cause 404 errors → `blockman/index.html` → owner AI-3
- [P1] parkour: Missing cubemap textures (`cubemap_0.png` through `cubemap_5.png`) referenced in environment setup → `blockman/parkour.html` → owner AI-5
- [P1] games: Check for dead links or unstyled buttons in game hub launcher → `blockman/games.html` → owner AI-4
- [P2] mobile: Ensure tap targets across mobile HUD and dpad/action stick meet 44px min size → `blockman/engine/` → owner AI-4
- [P2] assets: Monitor total repository size to stay comfortably under 100 MB limit → `blockman/` → owner AI-5
