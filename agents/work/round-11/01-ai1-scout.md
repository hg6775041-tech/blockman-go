# AI-1 Scout — Repo Cartographer — Round 11

I have completed the repository cartography and analysis for Round 11.

## Changes
- Created `blockman/ai1-reply.md` containing the complete repository map, hotspots, size snapshot, and actionable tickets for the team.

## Checks
- Verified file listing of HTML entry points and folder sizes using Python script under `blockman/`:
  - Total `blockman/` folder size: **45.55 MB** (well under the 100 MB limit).
  - Top folders: `gui` (21.40 MB), `blockman-go-map-template` (8.24 MB), `sky` (4.15 MB), `textures` (3.57 MB).
- Checked `games.html` links (`parkour.html`, `bedwars.html`, `index.html`) — all valid and present in `blockman/`.

## Report (`blockman/ai1-reply.md`)

```markdown
# AI-1 — Scout (Repo Cartographer) Report

## Repo map
- `blockman/index.html` — Main sandbox lobby / editor / block world game entry point.
- `blockman/bedwars.html` — BedWars multiplayer / singleplayer combat game mode.
- `blockman/parkour.html` — Parkour obstacle course level mode.
- `blockman/tnt-tag.html` — TNT Tag mini-game mode.
- `blockman/games.html` — Game selector / hub menu linking to main modes.
- `blockman/bedwars-whitebox.html` — Minimal whitebox test fixture for BedWars mechanics.
- `blockman/engine/` — Core game engine modules, physics, rendering helpers, and sound synthesis.
- `blockman/gui/` — UI textures, icons, HUD elements, and button assets.
- `blockman/textures/` — Block and world textures (Minecraft voxel style).
- `blockman/items/` — Item icons and sprites.
- `blockman/sky/` — Skybox textures and gradient backgrounds.
- `blockman/sounds/` — SFX and audio files.
- `blockman/models/` — 3D model assets (JSON/GLTF).

## Hotspots
1. `blockman/bedwars.html` — Large monolithic file handling shop state, touch controls, audio synthesis, and match loops; prone to state desync or audio context policy errors on mobile.
2. `blockman/index.html` — Massive entry point (194KB) combining voxel editing, inventory, physics, and UI logic.
3. `blockman/gui/` — Largest folder footprint (21.40 MB); potential uncompressed PNG assets or redundant UI sprites.

## Tickets
1. `[P1] gui: Large asset directory footprint (21.40 MB out of 45.55 MB total) → blockman/gui/ → owner AI-5`
2. `[P1] bedwars: Potential audio context autoplay block / missing sound handling on mobile tap → blockman/bedwars.html → owner AI-2`
3. `[P2] index: High complexity / monolithic script structure in main lobby → blockman/index.html → owner AI-3`
4. `[P2] mobile: Ensure touch controls and button tap targets satisfy 44px min in all game modes → blockman/parkour.html → owner AI-4`

## Size snapshot (Top folders in blockman/)
- `gui`: 21.40 MB
- `blockman-go-map-template`: 8.24 MB
- `sky`: 4.15 MB
- `textures`: 3.57 MB
- `engine`: 1.87 MB
- `sounds`: 1.24 MB
- `bedwars`: 1.19 MB
- `items`: 0.86 MB
- `lang`: 0.62 MB
- `settings`: 0.29 MB
- `textures-bg`: 0.28 MB
- `parkour`: 0.26 MB
- `models`: 0.13 MB
- `recipes`: 0.13 MB
- `hotbar`: 0.09 MB
- `fonts`: 0.06 MB
- **Total blockman size**: 45.55 MB (well under the 100 MB limit).
```
