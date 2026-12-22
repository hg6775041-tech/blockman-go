# AI-1 Scout — Repo Cartographer — Round 8

# Repo map
- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block/world textures (5.5MB).
  - `engine/`: Core logic (2.1MB).
  - `blockman-go-map-template/`: Map data (30MB).

# Hotspots
- `blockman/gui/`: Largest asset folder, likely source of mobile layout issues.
- `blockman/blockman-go-map-template/`: Largest folder, potential performance bottleneck.
- `blockman/games.html`: Central navigation hub; needs verification for broken links.

# Tickets
- [P1] UI: `blockman/gui/` assets are large (23MB); investigate if they are optimized for mobile. → `blockman/gui/` → AI-5
- [P2] Gameplay: `blockman-go-map-template/` contains `.bts` files with TODOs; verify if these are active logic. → `blockman/blockman-go-map-template/` → AI-3
- [P2] Assets: `blockman/textures/` has 878 files; check for unused assets. → `blockman/textures/` → AI-5

# Size snapshot
1. `blockman/blockman-go-map-template/` (30MB)
2. `blockman/gui/` (23MB)
3. `blockman/textures/` (5.5MB)
4. `blockman/sky/` (4.2MB)
5. `blockman/engine/` (2.1MB)

*Note: Total `blockman/` folder size is well within the 100MB limit.*
