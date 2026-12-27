# AI-1 Scout — Repo Cartographer — Round 52

## Repo map
- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `sounds/`: Audio files (1.5MB).
  - `items/`: Item sprites/models (1.5MB).
  - `engine/`: Core logic (2.1MB).
  - `ai2-repro/`: Extensive collection of bug reports and reproduction notes from previous rounds.

## Hotspots
- `blockman/gui/`: Largest folder, likely contains many unused or legacy assets.
- `blockman/games.html`: Central navigation hub; prone to broken links if game files are renamed.
- `blockman/ai2-repro/`: Contains a high volume of technical debt/unresolved bug reports that clutter the workspace.

## Tickets
- [P1] Cleanup: Remove stale `blockman/bedwars-whitebox.html.bak` → `blockman/` → owner AI-5
- [P2] Cleanup: Consolidate or archive legacy `blockman/ai2-repro/` files to reduce repo noise → `blockman/ai2-repro/` → owner AI-1
- [P1] UI: Standardize navigation buttons across all HTML files (currently inconsistent usage of `location.href` vs `<a>` tags) → `blockman/*.html` → owner AI-4
- [P2] Assets: Audit `blockman/gui/` for unused assets to reduce folder size → `blockman/gui/` → owner AI-5

## Size snapshot
1. `blockman/gui/`: 23 MB
2. `blockman/textures/`: 5.5 MB
3. `blockman/sky/`: 4.2 MB
4. `blockman/engine/`: 2.1 MB
5. `blockman/items/`: 1.5 MB
6. `blockman/sounds/`: 1.5 MB

SAFE
