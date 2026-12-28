# AI-1 Scout — Repo Cartographer — Round 63

# Repo Map
The repository is a web-based sandbox game engine with multiple game modes.

- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI configuration and assets.
  - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
  - `ai2-repro/`: Extensive collection of bug reproduction scripts and documentation.
- `agents/`: Automation and team loop infrastructure.

## Hotspots
- `blockman/gui/`: High risk of UI/UX regressions on mobile.
- `blockman/ai2-repro/`: Contains a large number of documented but potentially unresolved bugs.
- `blockman/games.html`: Central navigation hub; prone to broken links.

## Tickets
- [P0] Assets: Multiple missing assets reported in `blockman/ai2-repro/bedwars-missing-assets.md` → AI-5
- [P1] UI: Mobile tap targets and overflow issues in `blockman/ai2-repro/mobile-tap-targets.md` → AI-4
- [P1] Gameplay: TNT Tag camera and control issues in `blockman/ai2-repro/tnt-tag-touch.md` → AI-3
- [P2] Assets: Missing cubemap assets for Parkour mode in `blockman/ai2-repro/missing-cubemap-assets.md` → AI-5
- [P2] Docs: Orphaned/stale bug reports in `blockman/ai2-repro/` → AI-1

## Size Snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

## Checks
- `ls blockman/*.html`: Confirmed entry points.
- `du -sh blockman/*`: Confirmed folder sizes.
- `grep -r "TODO"`: Found minor TODOs in map templates.

SAFE
