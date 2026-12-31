# AI-1 Scout — Repo Cartographer — Round 85

## Repo map
- `blockman/`: Core game engine, assets, and modes.
  - `index.html`: Main sandbox entry.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Specific game modes.
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Core logic (2.1MB).

## Hotspots
- `blockman/index.html`: Central entry point, high complexity.
- `blockman/gui/`: Heavily used for UI, likely source of overflow/tap-target issues.
- `blockman/bedwars.html`: Largest game mode file, complex dependencies.

## Tickets
- [P1] UI: Inconsistent tap targets across game modes (target < 44px) → `blockman/gui/` → AI-4
- [P2] Assets: `blockman/blockman-go-map-template` (30MB) appears unused in main game loops → `blockman/` → AI-5
- [P1] Code: High number of JS files (3766) suggests potential performance/loading overhead → `blockman/` → AI-5
- [P0] Gameplay: Verify if `three.min.js` is correctly referenced across all modes (multiple paths used) → `blockman/*.html` → AI-2

## Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

*Note: Total repo size is well within the 100MB limit for the `blockman/` directory.*
