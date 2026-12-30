# AI-1 Scout — Repo Cartographer — Round 78

## Repo map
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets and layouts.
  - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
  - `engine/`: Shared engine code.
- `agents/`: AI team coordination and task management.

## Hotspots
- `blockman/index.html`: Main entry point, high traffic, frequent UI updates.
- `blockman/gui/`: UI assets; prone to overflow issues on mobile.
- `blockman/bedwars/`: Complex game mode with many dependencies.

## Tickets
- [P0] Assets: Missing APK files referenced in `BlockWorldGO.html` and `BlockWorldGO-Android13.html` → `BlockWorldGO.html:line-unknown` → owner AI-5.
- [P1] UI: Mobile tap targets and overflow issues in `blockman/gui/` → `blockman/gui/:line-unknown` → owner AI-4.
- [P2] Cleanup: Remove redundant/stale `ai*-*.js` files in `blockman/` root → `blockman/:line-unknown` → owner AI-1.

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB
6. `blockman/recipes`: 1.8 MB
7. `blockman/sounds`: 1.5 MB
8. `blockman/items`: 1.5 MB
9. `blockman/bedwars`: 1.3 MB
10. `blockman/lang`: 656 KB

## Checks
- `du -sh blockman/*`: Verified folder sizes.
- `node blockman/ai1-check-all-links.js`: Identified broken APK references in root HTML files.
- `ls -R blockman/`: Verified file structure.

SAFE
