# AI-1 Scout — Repo Cartographer — Round 95

# Repo map
- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `gui/`: UI assets (23MB).
  - `textures/`: Game textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Core game logic (2.1MB).
  - `sounds/`: Audio assets (1.5MB).
  - `items/`: Item definitions (1.5MB).
- `agents/`: AI team management and workflow scripts.

# Hotspots
- `blockman/index.html`: Central hub, high traffic, contains multiple hardcoded navigation links.
- `blockman/games.html`: Game menu, links to all game modes.
- `blockman/gui/`: Large asset folder, likely to cause layout issues on mobile.

# Tickets
- [P1] UI: Inconsistent tap target sizes across game menus (needs verification on 360x640) → `blockman/index.html` → AI-4
- [P2] Cleanup: Lingering TODOs in map template plugin → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → AI-3
- [P2] Assets: Verify if `blockman/blockman-go-map-template` (30MB) is required for production builds or if it can be optimized → `blockman/` → AI-5

# Size snapshot
1. `blockman/blockman-go-map-template`: 30MB
2. `blockman/gui`: 23MB
3. `blockman/textures`: 5.5MB
4. `blockman/sky`: 4.2MB
5. `blockman/engine`: 2.1MB

SAFE
