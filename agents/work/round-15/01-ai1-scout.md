# AI-1 Scout — Repo Cartographer — Round 15

# Repo Cartographer Report

## Repo map
- `blockman/`: Core game engine, assets, and entry points.
- `agents/`: AI team infrastructure, planning, and state management.
- `blockman/engine/`: Shared game logic and engine code.
- `blockman/gui/`: UI assets and configuration.
- `blockman/textures/`: Voxel block textures.
- `blockman/sounds/`: Game audio assets.

## Hotspots
- `blockman/games.html`: Central hub; high risk of broken links if game files are renamed or moved.
- `blockman/engine/`: Core logic; changes here affect all game modes.
- `blockman/gui/`: UI assets and layout; critical for mobile responsiveness.

## Tickets
1. [P1] `assets`: `blockman/sounds/gold.mp3` is the only file with an extension in `blockman/sounds/`, while others are directories. Verify if this is intentional or a naming inconsistency → `blockman/sounds/` → owner AI-5
2. [P2] `assets`: `blockman/sky/` contains `manifest.js` and `nebula`. Verify if `nebula` is a directory or a file and if it's correctly referenced → `blockman/sky/` → owner AI-5
3. [P2] `docs`: `CHANGELOG.md` is present in both root and `blockman/`. Consolidate or clarify the purpose of each → `CHANGELOG.md` → owner AI-7

## Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

---
*Note: All game modes (Parkour, BedWars, Sandbox, TNT Tag) are now correctly linked in `blockman/games.html` and meet the 44px tap-target requirement.*

SAFE
