# AI-1 Scout Report — Round 12

## Repo map

- `./blockman/index.html` — Main sandbox game mode / lobby / editor entry point.
- `./blockman/games.html` — Game browser hub linking to game modes (BedWars, Parkour, Sandbox).
- `./blockman/bedwars.html` — BedWars multiplayer / bot arena mode.
- `./blockman/bedwars-whitebox.html` — BedWars prototype layout.
- `./blockman/parkour.html` — Parkour obstacle course mode.
- `./blockman/tnt-tag.html` — TNT Tag mini-game mode.
- `./blockman/engine/` — Core game engine, rendering, controls, and networking scripts.
- `./blockman/gui/` — GUI components, HUD overlays, modals, and touch controls.
- `./blockman/textures/`, `./textures/` — Block and item textures (Minecraft style).
- `./blockman/items/`, `./blockman/hotbar/` — Item definitions and hotbar UI icons.
- `./blockman/sky/` — Skybox textures and cubemap assets.
- `./blockman/sounds/` — Audio effects and ambient sounds.
- `./blockman/models/` — 3D models and JSON model templates.
- `./agents/` — AI team workflow runner, state, and role definitions.

## Hotspots

1. `blockman/games.html` — Limited links and hardcoded static paths that may drift from active game entry points.
2. `blockman/gui/` — Large folder (21.40 MB) containing complex GUI assets and layout scripts prone to mobile scaling issues.
3. `blockman/engine/` — Core game logic where cross-mode crashes or asset loading 404s frequently occur.
4. `blockman/bedwars.html` — Complex multiplayer/bot loop with potential audio or shop scrolling regressions.

## Size snapshot

Top folders in `blockman/`:
- `gui`: 21.40 MB
- `blockman-go-map-template`: 8.24 MB
- `sky`: 4.15 MB
- `textures`: 3.57 MB
- `engine`: 1.87 MB
- `bedwars`: 1.19 MB
- `sounds`: 1.24 MB
- `items`: 0.86 MB
- `lang`: 0.62 MB
- `settings`: 0.29 MB
- `textures-bg`: 0.28 MB
- `parkour`: 0.26 MB
- `models`: 0.13 MB
- `recipes`: 0.13 MB
- `hotbar`: 0.09 MB
- `fonts`: 0.06 MB
- **Total blockman folder size**: 45.55 MB (well under the 100 MB limit).

## Tickets

1. `[P0] games: missing links for tnt-tag.html and index.html in games.html navigation hub → blockman/games.html:15 → owner AI-3`
2. `[P1] gui: mobile tap target sizing below 44px on small viewports (360x640) → blockman/gui/ → owner AI-4`
3. `[P1] engine: potential unhandled asset load errors or audio warnings in bedwars bot mode → blockman/bedwars.html → owner AI-2`
4. `[P2] assets: unused or oversized texture assets in gui/ folder contributing to 21MB footprint → blockman/gui/ → owner AI-5`
