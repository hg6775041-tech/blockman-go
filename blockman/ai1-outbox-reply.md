# AI-1 Scout Report — Round 60

## Repo map

- `blockman/index.html` — Main sandbox game entry point (creative building, hotbar, world saving).
- `blockman/games.html` — Game hub menu linking to all game modes.
- `blockman/parkour.html` — Parkour game mode with obstacle course and scoring.
- `blockman/bedwars.html` — BedWars tactical combat mode with shop, team bases, and items.
- `blockman/tnt-tag.html` — TNT Tag mini-game with running, timer, and elimination.
- `blockman/gui/` — GUI assets, icons, buttons, overlays.
- `blockman/textures/` — Block and item textures (Minecraft style).
- `blockman/items/` — Item definitions and inventory icon assets.
- `blockman/sky/` — Skybox and environment textures.
- `blockman/sounds/` — Audio effects for actions and game events.
- `blockman/engine/` — Core game engine and utilities.

## Hotspots

1. `blockman/bedwars/` — Complex shop, team, and item mechanics; prone to audio/shop asset state issues.
2. `blockman/index.html` — Large sandbox script bundle with touch controls, mobile layout scaling, and state persistence.
3. `blockman/gui/` — Large GUI asset folder (21.59 MB) containing numerous overlays and icons that need responsive validation.

## Tickets

- [P0] `bedwars`: Ensure all shop audio and button interactions have fallback handlers to prevent unhandled rejections or silent failures → `blockman/bedwars.html` → owner AI-3
- [P1] `gui`: Mobile viewport overflow and tap target sizing (<44px) on small screens (360x640) → `blockman/index.html` → owner AI-4
- [P1] `assets`: Unused asset cleanup and verification across large GUI folders to keep repo lightweight → `blockman/gui/` → owner AI-5
- [P2] `games`: Add quick breadcrumb / navigation bar consistency across secondary game modes → `blockman/tnt-tag.html` → owner AI-3

## Size snapshot

Top folders by size under `blockman/`:
1. `gui/`: 21.59 MB
2. `blockman-go-map-template/`: 8.24 MB
3. `textures/`: 3.57 MB
4. `sky/`: 4.15 MB
5. `sounds/`: 1.24 MB
6. `bedwars/`: 1.19 MB
7. `engine/`: 1.87 MB
