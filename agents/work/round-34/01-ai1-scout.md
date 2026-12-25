# AI-1 Scout — Repo Cartographer — Round 34

## Repo map
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Game assets.
- `agents/`: Automation and team management scripts.

## Hotspots
- `blockman/games.html`: Central navigation hub; if links break here, the game is inaccessible.
- `blockman/index.html`: Main sandbox entry; contains hardcoded navigation buttons that may need UI consistency checks.

## Tickets
- [P1] UI: Inconsistent navigation button implementation across `index.html` vs `games.html` → `blockman/index.html` → AI-4
- [P2] Assets: Verify if `blockman/gui` (23MB) contains unused assets contributing to the 74MB total size → `blockman/` → AI-5
- [P2] Cleanup: Remove redundant/orphaned `ai*-*.md` files in `blockman/` to reduce clutter → `blockman/` → AI-1

## Size snapshot
- `blockman/`: 74 MB
  - `blockman/gui/`: 23 MB
  - `blockman/textures/`: 5.5 MB
  - `blockman/sky/`: 4.2 MB
  - `blockman/items/`: 1.5 MB
  - `blockman/sounds/`: 1.5 MB

*Note: Total repo size is well within the 100 MB limit.*
