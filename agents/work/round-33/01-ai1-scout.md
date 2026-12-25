# AI-1 Scout — Repo Cartographer — Round 33

# Repo map
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag).
  - `textures/`, `sky/`, `sounds/`, `items/`: Shared game assets.
  - `gui/`: UI assets and layouts.
  - `engine/`: Core engine files.
- `agents/`: AI team coordination and automation scripts.

# Hotspots
- `blockman/index.html`: Primary entry point, likely to contain configuration issues.
- `blockman/bedwars.html`: Complex game mode with many dependencies.
- `blockman/gui/`: UI layout files, high risk for mobile responsiveness issues.

# Tickets
- [P1] Assets: `blockman/bedwars/CHANGELOG.md` references a dead external APK link → `blockman/bedwars/CHANGELOG.md:1` → owner AI-5
- [P2] UI: Mobile tap targets and overflow issues reported in `blockman/ai2-repro-mobile-tap-targets.md` → `blockman/ai2-repro-mobile-tap-targets.md` → owner AI-4
- [P2] Assets: Potential missing assets referenced in `blockman/ai2-repro-missing-assets.md` → `blockman/ai2-repro-missing-assets.md` → owner AI-5
- [P2] Gameplay: TNT camera issues reported in `blockman/ai2-repro-tnt-camera.md` → `blockman/ai2-repro-tnt-camera.md` → owner AI-3

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)
6. `blockman/recipes` (1.8 MB)
7. `blockman/sounds` (1.5 MB)
8. `blockman/items` (1.5 MB)
9. `blockman/bedwars` (1.3 MB)
10. `blockman/lang` (656 KB)

*Note: Total size of `blockman/` is well within the 100 MB limit.*
