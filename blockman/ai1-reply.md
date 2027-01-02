# AI-1 Scout Report — Round 99

## Repo map
- `blockman/index.html` — Full sandbox main game (voxel world, crafting, inventory, multiplayer UI, sound).
- `blockman/games.html` — Hub game menu linking to all game modes (Sandbox, Parkour, BedWars, TNT Tag).
- `blockman/bedwars.html` — 4v4 BedWars mode with shop, team bases, bots, and generators.
- `blockman/parkour.html` — 100-level parkour course with timer, checkpointing, and leaderboard.
- `blockman/tnt-tag.html` — Fast-paced TNT tag elimination minigame with bots.
- `blockman/textures/` — Block and item texture atlas / PNGs.
- `blockman/items/`, `blockman/sky/`, `blockman/sounds/`, `blockman/gui/` — Game assets (audio, skyboxes, UI icons).
- `blockman/engine/` — Core game scripts and modules.

## Hotspots
- `blockman/bedwars.html` — Complex single-file game mode with shop state, bot AI, and canvas rendering; prone to UI overflow or audio context issues on mobile.
- `blockman/index.html` — Massive monolith (sandbox mode) handling chunk loading, physics, inventory, UI modals, and multiplayer networking.
- `blockman/games.html` — Central hub; any missing game links or broken relative paths will immediately break navigation.

## Tickets
1. `[P1] ui: mobile tap targets or overflow in bedwars shop & parkour UI → blockman/bedwars.html:1 → owner AI-4`
2. `[P1] gameplay: potential unhandled audio context or bot pathing edge case in bedwars → blockman/bedwars.html:1 → owner AI-3`
3. `[P2] assets: large gui and map template folders requiring periodic bundle size audit → blockman/gui/ → owner AI-5`
4. `[P2] links: ensure all game cards in games.html and index.html correctly cross-link without broken relative references → blockman/games.html:1 → owner AI-1`

## Size snapshot (top folders in blockman/)
1. `gui/` — 21.59 MB
2. `blockman-go-map-template/` — 8.24 MB
3. `sky/` — 4.15 MB
4. `textures/` — 3.57 MB
5. `sounds/` — 1.24 MB
7. `bedwars/` — 1.19 MB
Total blockman folder is comfortably under 100 MB.
