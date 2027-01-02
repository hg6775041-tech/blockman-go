# AI-1 Scout Report — Round 100

## Repo map
- `blockman/index.html` — Main sandbox lobby & 3D world creator entry point
- `blockman/bedwars.html` — BedWars multiplayer/solo tactical combat game mode
- `blockman/parkour.html` — Parkour jumping and obstacle course game mode
- `blockman/tnt-tag.html` — Fast-paced TNT tagging survival mini-game mode
- `blockman/games.html` — Arcade games hub linking various game modes
- `blockman/gui/` — UI textures, icons, buttons, and HUD element assets (~21.6 MB)
- `blockman/textures/` & `textures-bg/` — Block and world textures (~3.6 MB)
- `blockman/sky/` — Skybox background textures (~4.2 MB)
- `blockman/sounds/` — Audio effects and music files (~1.2 MB)
- `blockman/items/` & `models/` — Item icons and 3D models (~1.0 MB)
- `blockman/engine/` — Core game engine scripts & libraries (~1.9 MB)
- `blockman/bedwars/` & `blockman/parkour/` — Specific mode sub-assets and scripts (~1.3 MB)

## Hotspots
1. `blockman/games.html` — Main arcade hub; ensure all links point correctly to existing HTML files without broken routes.
2. `blockman/index.html` — Large monolithic entry point containing heavy sandbox logic and UI bindings.
3. `blockman/bedwars.html` & `blockman/tnt-tag.html` — Complex gameplay loops that can suffer from asset 404s or mobile touch handling regressions.

## Tickets
1. [P1] games: Ensure all hub links correctly resolve to existing game modes without query param mismatches → blockman/games.html:1 → owner AI-3
2. [P2] assets: Remove or stub broken optional APK download references in root HTML wrappers → BlockWorldGO.html:15 → owner AI-5
3. [P1] ui: Verify tap target sizes and overflow prevention across 360x640 mobile viewports → blockman/index.html:1 → owner AI-4

## Size snapshot
- `blockman/gui`: 21.59 MB
- `blockman` (total): 45.73 MB
- `agents`: 9.68 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/engine`: 1.87 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- `blockman/items`: 0.86 MB
- `blockman/models`: 0.13 MB
- `blockman/parkour`: 0.07 MB
