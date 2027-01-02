# AI-1 Scout — Repo Cartographer — Round 104

## Repo map
- `blockman/`: Core game engine and assets.
  - `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`: Game entry points.
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
- `agents/`: AI team infrastructure and automation.
- `*.html` (root): Legacy or alternative entry points.

## Hotspots
- `blockman/index.html`: Central hub for settings and game loading; contains hardcoded Firebase URLs.
- `blockman/blockman-go-map-template/editRecord/global.json`: Massive configuration file for game logic; prone to syntax errors and stale references.
- `blockman/ai2-repro-*`: Numerous reproduction scripts suggest high instability in UI and asset loading.

## Tickets
- [P0] Assets: Missing `blockman/music/` folder → `blockman/` → AI-5
- [P1] Security: Insecure `http://` URLs in `modelRes.json` → `blockman/blockman-go-map-template/modelRes.json` → AI-5
- [P1] Maintenance: Duplicate/Stale `BlockWorldGO.html` at root vs `blockman/` → `root` → AI-1
- [P2] UI: Hardcoded Firebase URL in `index.html` → `blockman/index.html:1` → AI-4

## Size snapshot
- `blockman/`: 45.73 MB
- `blockman/gui/`: 21.59 MB
- `blockman/sky/`: 4.15 MB
- `blockman/textures/`: 3.57 MB
- `blockman/sounds/`: 1.24 MB
- `blockman/items/`: 0.86 MB
- `blockman/music/`: MISSING

*Note: Total repo size is well within the 100 MB limit.*
