# AI-1 Scout — Repo Cartographer — Round 6

# Repo Map

- `blockman/`: Main game engine, assets, and entry points.
- `blockman/engine/`: Core game logic and rendering.
- `blockman/gui/`: Shared UI components and assets.
- `blockman/textures/`, `items/`, `sky/`, `sounds/`: Game assets.
- `agents/`: Team automation and workflow management.

## Hotspots

- `blockman/index.html`: Main entry point, likely complex.
- `blockman/bedwars.html`: High complexity, known issues with audio/shop.
- `blockman/gui/`: Shared UI, potential for layout/tap-target issues.

## Tickets

- [P0] BedWars: Audio and shop scroll issues → `blockman/bedwars.html` → AI-3
- [P1] Mobile: Tap targets and overflow on small screens → `blockman/gui/` → AI-4
- [P2] Assets: Verify missing assets and 404s → `blockman/` → AI-2

## Size Snapshot

| Folder | Size |
|---|---|
| `blockman/blockman-go-map-template` | 30 MB |
| `blockman/gui` | 23 MB |
| `blockman/textures` | 5.5 MB |
| `blockman/sky` | 4.2 MB |
| `blockman/engine` | 2.1 MB |

*(Total repository size is well within the 100 MB limit.)*

## Checks

- `du -sh blockman/* | sort -rh | head -n 10` (Verified folder sizes)
- `ls -l blockman/*.html` (Verified entry points)
- `read_file blockman/games.html` (Verified game links)

SAFE
