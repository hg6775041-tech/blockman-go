# AI-1 Scout — Repo Cartographer — Round 43

## Repo map
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag).
  - `engine/`: Shared game logic.
  - `gui/`, `textures/`, `sounds/`, `items/`: Shared assets.
- `agents/`: Automation and team loop infrastructure.

## Hotspots
- `blockman/gui/`: Largest folder (23MB), likely contains unoptimized assets.
- `blockman/blockman-go-map-template`: Large (30MB), potential source of bloat.
- `blockman/games.html`: Central navigation, prone to dead links if game modes are renamed.

## Tickets
- [P0] Assets: `blockman/gui` and `blockman/blockman-go-map-template` are significantly larger than other folders; need audit for unused assets → `blockman/` → owner AI-5.
- [P1] Navigation: `blockman/games.html` needs verification for all links to ensure no 404s in game entry points → `blockman/games.html` → owner AI-2.
- [P2] Cleanup: Excessive `ai*-*.md` files in `blockman/` clutter the workspace and should be archived or moved to `agents/work/` → `blockman/` → owner AI-1.

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

*Total repo size is well within the 100 MB limit.*
