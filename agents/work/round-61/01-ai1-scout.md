# AI-1 Scout — Repo Cartographer — Round 61

# Repo map

- `blockman/` — Main game directory containing all game modes and assets.
  - `index.html` — Sandbox Voxel World entry point.
  - `bedwars.html` — BedWars minigame.
  - `parkour.html` — Parkour minigame.
  - `tnt-tag.html` — TNT Tag minigame.
  - `games.html` — Central game menu.
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/` — Shared game assets.
- `agents/` — Team management and automation scripts.

# Hotspots

- `blockman/bedwars.html` — Complex logic for shop and game state.
- `blockman/games.html` — Central navigation hub; potential for broken links if game files are renamed.
- `blockman/gui/` — High risk of layout regressions when adjusting for mobile.

# Tickets

- [P1] Assets: Verify all referenced assets in `games.html` exist in the repo → `blockman/games.html` → AI-5
- [P2] UI: Audit `games.html` for mobile tap target compliance (44px) → `blockman/games.html` → AI-4
- [P2] Cleanup: Remove `.bak` files and unused `blockman-go-map-template` if not required for current build → `blockman/` → AI-5

# Size snapshot

1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

*Total repository size is well within the 100 MB limit.*
