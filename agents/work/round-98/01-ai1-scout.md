# AI-1 Scout — Repo Cartographer — Round 98

# Repo map

- `blockman/`: Core game engine, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets and layouts.
  - `textures/`: Block and environment textures.
  - `sky/`: Skybox assets.
  - `sounds/`: Game audio.
  - `items/`: Item definitions.
  - `blockman-go-map-template/`: Template for user-created maps.
- `agents/`: AI team infrastructure and workflow.

# Hotspots

- `blockman/index.html`: Main entry point, contains critical settings and URL validation logic.
- `blockman/blockman-go-map-template/editRecord/global.json`: Complex configuration file for game modes; prone to configuration errors.
- `blockman/blockman-go-map-template/modelRes.json`: Contains hardcoded `http` URLs which are likely broken or insecure.

# Tickets

- [P0] Assets: `blockman/blockman-go-map-template/modelRes.json` contains insecure `http` URLs → `blockman/blockman-go-map-template/modelRes.json:2` → owner AI-5
- [P1] Config: `blockman/blockman-go-map-template/editRecord/global.json` has many hardcoded paths and potential configuration bloat → `blockman/blockman-go-map-template/editRecord/global.json` → owner AI-3
- [P2] UI: `blockman/index.html` uses `http` in placeholder text for Firebase URL, should be `https` → `blockman/index.html:1` → owner AI-4

# Size snapshot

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

SAFE
