# AI-1 Scout — Repo Cartographer — Round 94

# Repo map
- `blockman/`: Main game source directory.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `gui/`: UI assets and layouts.
  - `textures/`: Block and environment textures.
  - `sky/`: Skybox assets.
  - `engine/`: Core game logic.
  - `blockman-go-map-template/`: Map development assets.

# Hotspots
- `blockman/games.html`: Central navigation hub; potential for broken links if game files are moved.
- `blockman/blockman-go-map-template/`: Large directory (30MB) containing complex plugin/trigger logic.
- `blockman/gui/`: Frequent UI updates likely to cause layout regressions.

# Tickets
- [P1] Assets: `blockman/blockman-go-map-template` is 30MB, significantly impacting repo size → `blockman/` → AI-5
- [P2] Cleanup: Multiple `TODO` comments in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → AI-3
- [P2] Navigation: Ensure all `location.href` calls in JS handle `file:` protocol gracefully (some already do, need consistency) → `blockman/` → AI-4

# Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB
