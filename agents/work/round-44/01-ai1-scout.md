# AI-1 Scout — Repo Cartographer — Round 44

# Repo map
- `blockman/`: Core game engine, assets, and game modes.
  - `bedwars/`, `parkour/`, `tnt-tag/`: Game-specific logic and assets.
  - `gui/`: UI definitions and imagesets.
  - `textures/`, `sky/`, `sounds/`, `items/`: Shared game assets.
  - `*.html`: Entry points for game modes.

# Hotspots
- `blockman/GLTFLoader.js`: Complex dependency, likely to break with asset updates.
- `blockman/gui/`: High density of JSON configuration files, prone to syntax errors.
- `blockman/index.html`: Central entry point, contains critical settings and logic.

# Tickets
- [P1] Assets: Many `gui/imageset/*.json` files contain dead/external links to `texturepacker.com` → `blockman/gui/imageset/` → owner AI-5
- [P2] Docs: `blockman/bedwars/CREDITS.md` contains outdated/external mediafire links → `blockman/bedwars/CREDITS.md` → owner AI-1
- [P2] Code: `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` contains TODOs for UI/logic → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → owner AI-3

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

*Note: The repo is well within the 100 MB limit.*
