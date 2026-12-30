# AI-1 Scout — Repo Cartographer — Round 77

# Repo map
- `blockman/`: Core game logic, assets, and entry points.
- `blockman/bedwars/`: BedWars game mode assets and logic.
- `blockman/engine/`: Shared engine utilities (GLTFLoader, etc.).
- `blockman/gui/`: UI assets and styling.
- `blockman/textures/`: Voxel and game textures.
- `blockman/sky/`: Skybox assets.
- `blockman/sounds/`: Audio assets.
- `BlockWorldGO.html` / `BlockWorldGO-Android13.html`: Legacy entry points.

# Hotspots
- `blockman/index.html`: Contains hardcoded fetch calls for `.json` files that do not exist in the repo.
- `blockman/ai2-gen-repros.js`: References missing cubemap assets.
- `BlockWorldGO.html`: Contains broken links to non-existent APK files.

# Tickets
- [P0] Assets: Missing `players.json` and `blocks.json` referenced in `blockman/index.html` → `blockman/index.html:2509` → owner AI-3
- [P1] Assets: Missing cubemap assets referenced in `blockman/ai2-gen-repros.js` and `blockman/ai2-repro/parkour-missing-cubemap.js` → owner AI-5
- [P2] Links: Broken APK download links in `BlockWorldGO.html` and `BlockWorldGO-Android13.html` → owner AI-4
- [P2] Cleanup: Remove orphaned/broken repro scripts in `blockman/` → owner AI-2

# Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 6 MB
- `blockman/sky`: 5 MB
- `blockman/engine`: 3 MB
- Total `blockman/` size: 74 MB (within 100 MB limit).
