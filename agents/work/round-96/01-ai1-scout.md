# AI-1 Scout — Repo Cartographer — Round 96

## Repo map
- `blockman/`: Core game engine and assets.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
  - `engine/`: Core JS logic.
  - `bedwars/`, `parkour/`: Game-specific logic.
- `agents/`: AI team coordination and task tracking.

## Hotspots
- `blockman/games.html`: Central hub for all game modes; high risk of broken navigation.
- `blockman/index.html`: Main sandbox entry; contains hardcoded navigation buttons.
- `blockman/download/`: Directory exists but is largely empty/stale; referenced by root files.

## Tickets
- [P1] Assets: `download/` directory is missing expected APK files → `blockman/download/` → owner AI-5
- [P2] Navigation: `games.html` links are functional but lack consistent mobile-friendly tap targets → `blockman/games.html` → owner AI-4
- [P2] Cleanup: Remove or fix stale references to `download/` in root HTML files → `BlockWorldGO.html` → owner AI-3

## Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

## Checks
- `du -sh blockman/*`: Verified folder sizes.
- `ls -F blockman/`: Verified file structure.
- `grep -r "href" blockman/*.html`: Verified navigation links.
- `grep -r "download/" blockman/`: Verified stale references.

SAFE
