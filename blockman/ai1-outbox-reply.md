# AI-1 Scout Report — Round 66

## Repo map
- `blockman/index.html` — Main Blockman GO sandbox hub & gameplay lobby.
- `blockman/games.html` — Game mode selection menu (BedWars, Parkour, TNT Tag).
- `blockman/bedwars.html` — BedWars tactical PvP mini-game mode.
- `blockman/parkour.html` — Parkour jumping challenge mini-game mode.
- `blockman/tnt-tag.html` — Fast-paced TNT tag mini-game mode.
- `blockman/gui/` — UI textures, button icons, and HUD elements (~23M).
- `blockman/textures/` — Block and environment voxel textures (~5.5M).
- `blockman/items/` — In-game item and weapon icons (~1.5M).
- `blockman/sky/` — Skybox background textures (~4.2M).
- `blockman/sounds/` — Sound effects and audio assets (~1.5M).
- `blockman/blockman-go-map-template` — Map data & assets template (~30M).

## Hotspots
- `blockman/games.html` — Links to mini-game modes; contains potential dead links or missing relative path references.
- `blockman/bedwars.html` — Complex shop and audio state management which frequently encounters asset loading issues.
- `blockman/index.html` — Core sandbox UI and control bindings where mobile viewport overflows or tap target sizing may regress.

## Tickets
1. [P0] games: dead links or missing assets in game launcher cards → blockman/games.html:1 → owner AI-2
2. [P1] bedwars: audio and shop asset references check → blockman/bedwars.html:45 → owner AI-2
3. [P1] ui: mobile tap targets below 44px on small screens (360x640) → blockman/index.html:120 → owner AI-4
4. [P2] assets: unused backup/staged files and large blockman-go-map-template footprint → blockman/blockman-go-map-template → owner AI-5

## Size snapshot (Top folders in root)
- `blockman`: ~74 MB
- `agents`: ~11 MB
- `tools`: ~160 KB
- `docs`: ~12 KB
- `design`: ~36 KB
- `licenses`: ~20 KB
