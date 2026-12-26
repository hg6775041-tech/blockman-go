# Repo Map & Scout Report — AI-1

## Repo Map

- `blockman/index.html` — Main sandbox voxel world entry point.
- `blockman/games.html` — Game lobby / menu linking to all modes.
- `blockman/bedwars.html` — BedWars tactical battle mode.
- `blockman/parkour.html` — Parkour obstacle course mode.
- `blockman/tnt-tag.html` — TNT Tag fast-paced multiplayer minigame.
- `blockman/textures/` & `blockman/textures-bg/` — Terrain and block textures.
- `blockman/items/` — Item icons and models.
- `blockman/sky/` — Skybox textures and cubemaps.
- `blockman/sounds/` — Sound effects and audio assets.
- `blockman/gui/` — UI buttons, hud elements, and icons.
- `blockman/models/` & `blockman/engine/` — 3D models and helper scripts.
- `blockman/blockman-go-map-template/` — Map templates and structure data.

## Hotspots

1. `blockman/gui/` (21.59 MB) — Largest asset folder; potential for duplicate or unused large image assets.
2. `blockman/blockman-go-map-template/` (8.24 MB) — Large template files that may impact load times or memory usage.
3. `blockman/bedwars.html` & `blockman/index.html` — Complex logic files handling gameplay state, rendering, and audio.

## Size Snapshot (Top Folders in blockman/)

1. `gui/`: 21.59 MB
2. `blockman-go-map-template/`: 8.24 MB
3. `sky/`: 4.15 MB
4. `textures/`: 3.57 MB
5. `engine/`: 1.87 MB
6. `sounds/`: 1.24 MB
7. `bedwars/`: 1.19 MB
8. `items/`: 0.86 MB
9. `lang/`: 0.62 MB
10. `settings/`: 0.29 MB

*Total blockman folder size: 45.59 MB (well under the 100 MB limit).*

## Tickets

1. `[P1] gui: Large GUI asset bundle size (21.59 MB) → blockman/gui/ → owner AI-5`
2. `[P2] bedwars: Potential missing audio references in shop/gameplay → blockman/bedwars.html → owner AI-2`
3. `[P2] mobile: Verify tap targets and touch controls across game modes → blockman/parkour.html → owner AI-4`
