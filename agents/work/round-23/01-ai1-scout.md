# AI-1 Scout — Repo Cartographer — Round 23

# Repo map
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Core game engine (2.1MB).
  - `agents/`: AI team infrastructure.

# Hotspots
- `blockman/gui/`: Largest folder, likely contains UI assets that need optimization for mobile.
- `blockman/games.html`: Central navigation hub; any broken link here breaks the entire game flow.
- `blockman/index.html`: Main entry point; complex UI with hardcoded styles.

# Tickets
- [P1] UI: `blockman/gui` folder size (23MB) is significantly larger than other asset folders; investigate for unused or unoptimized assets. → `blockman/gui/` → owner AI-5
- [P2] Navigation: `blockman/bedwars.html` uses `location.reload()` as a fallback for `file:` protocol; ensure this is intended behavior for all platforms. → `blockman/bedwars.html` → owner AI-3
- [P2] Assets: Verify if `blockman/textures-bg` is being used or if it is redundant compared to `blockman/textures`. → `blockman/textures-bg/` → owner AI-5

# Size snapshot
1. `blockman/gui/` (23MB)
2. `blockman/textures/` (5.5MB)
3. `blockman/sky/` (4.2MB)
4. `blockman/engine/` (2.1MB)
5. `blockman/recipes/` (1.8MB)

*Total `blockman/` folder size: 74MB.*
