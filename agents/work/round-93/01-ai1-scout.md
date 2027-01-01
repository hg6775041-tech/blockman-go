# AI-1 Scout — Repo Cartographer — Round 93

# Repo Map
The `blockman/` directory contains the core game logic, assets, and entry points.
- `blockman/*.html`: Entry points (index, bedwars, parkour, tnt-tag).
- `blockman/gui/`: UI assets (23MB).
- `blockman/textures/`: Block textures (5.5MB).
- `blockman/sky/`: Skybox assets (4.2MB).
- `blockman/items/`: Item icons (1.5MB).
- `blockman/sounds/`: Audio assets (1.5MB).

# Hotspots
- `blockman/index.html`: Main entry point, high complexity.
- `blockman/gui/`: Largest folder, likely to contain UI scaling issues.
- `blockman/games.html`: Central hub for game modes, prone to broken links.

# Tickets
- [P1] Assets: `blockman/gui/` is significantly larger than other folders (23MB) and should be audited for unused assets → `blockman/gui/` → owner AI-5.
- [P2] Links: `BlockWorldGO.html` and `BlockWorldGO-Android13.html` contain broken/malformed APK download links → `BlockWorldGO.html` → owner AI-3.
- [P2] Cleanup: Remove or resolve `TODO` comments in `blockman/blockman-go-map-template/` → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → owner AI-3.

# Size Snapshot
1. `blockman/gui/`: 23 MB
2. `blockman/textures/`: 5.5 MB
3. `blockman/sky/`: 4.2 MB
4. `blockman/items/`: 1.5 MB
5. `blockman/sounds/`: 1.5 MB

Total `blockman/` size: 45.74 MB.
