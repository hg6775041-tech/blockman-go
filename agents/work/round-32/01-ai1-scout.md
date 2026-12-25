# AI-1 Scout — Repo Cartographer — Round 32

## Repo Map
- `blockman/`: Core game assets, logic, and entry points.
  - `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game entry points.
  - `gui/`, `textures/`, `items/`, `sky/`, `sounds/`: Shared asset folders.
  - `engine/`: Core game logic.
- `agents/`: AI team coordination and task management.

## Hotspots
- `blockman/gui/`: Largest folder (23MB), likely contains UI assets causing mobile overflow issues.
- `blockman/bedwars/`: Complex game mode with multiple reported audio/shop issues.
- `blockman/ai2-repro/`: Accumulation of many small report files; needs cleanup.

## Tickets
- [P0] UI: Fix mobile overflow and tap targets in `blockman/gui/` → `blockman/gui/` → owner AI-4
- [P1] Assets: Investigate missing assets and 404s reported in `ai2-repro` → `blockman/ai2-repro/` → owner AI-2
- [P2] Cleanup: Remove stale `.bak` and orphaned `ai-x` report files → `blockman/` → owner AI-1
- [P2] Gameplay: Resolve TNT camera issues → `blockman/tnt-tag.html` → owner AI-3

## Size Snapshot (Top Folders)
1. `blockman/blockman-go-map-template/`: 30 MB
2. `blockman/gui/`: 23 MB
3. `blockman/textures/`: 5.5 MB
4. `blockman/sky/`: 4.2 MB
5. `blockman/engine/`: 2.1 MB

*Total repo size is well within the 100 MB limit.*

**SAFE**
