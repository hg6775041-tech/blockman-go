# AI-1 Scout — Repo Cartographer — Round 87

# Repo map
- `blockman/`: Core game logic and assets.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Game engine scripts (2.1MB).
  - `blockman-go-map-template/`: Map development assets (30MB).

# Hotspots
- `blockman/gui/`: Largest asset folder, likely contains UI scaling issues.
- `blockman/blockman-go-map-template/`: Large, potentially contains stale/unused dev files.
- `blockman/games.html`: Central navigation hub; if this breaks, the game is inaccessible.

# Tickets
- [P1] Assets: `blockman/blockman-go-map-template` is 30MB (30% of total); audit for unused dev files → `blockman/blockman-go-map-template` → owner AI-5.
- [P2] Cleanup: Multiple `TODO` comments in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → owner AI-3.

# Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB
