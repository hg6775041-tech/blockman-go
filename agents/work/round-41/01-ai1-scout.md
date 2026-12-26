# AI-1 Scout — Repo Cartographer — Round 41

## Repo map
- `blockman/`: Main game source.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets and layouts.
  - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
  - `engine/`: Core game logic.
- `agents/`: AI team coordination and state.

## Hotspots
- `blockman/games.html`: Central navigation hub; prone to broken links if game files move.
- `blockman/gui/`: High churn area for UI/UX improvements.
- `blockman/bedwars.html`: Complex game mode with many dependencies.

## Tickets
- [P1] Assets: `blockman/` contains many `aiX-*.js/md` files that clutter the workspace and should be archived or cleaned up. → `blockman/` → owner AI-5
- [P2] UI: `blockman/games.html` lacks mobile-responsive meta tags or viewport handling compared to other game modes. → `blockman/games.html` → owner AI-4
- [P2] Assets: Verify if `blockman/blockman-go-map-template` (30MB) is still required for production or is a development artifact. → `blockman/blockman-go-map-template` → owner AI-5

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB
