# AI-1 Scout Report — Round 13

## Repo map
- `blockman/index.html` — Main landing page & sandbox entry point.
- `blockman/games.html` — Game mode selection hub (Bedwars, Parkour, TNT Tag, Sandbox).
- `blockman/bedwars.html` — Bedwars multiplayer / solo gameplay mode with shop and item physics.
- `blockman/parkour.html` — Parkour obstacle course mode.
- `blockman/tnt-tag.html` — TNT Tag mini-game mode.
- `blockman/bedwars-whitebox.html` — Lightweight bedwars debug/test whitebox view.
- `blockman/engine/` — Core 3D engine, physics, voxel world generator.
- `blockman/gui/` — UI overlays, HUDs, buttons, shop interfaces.
- `blockman/textures/`, `blockman/sky/`, `blockman/items/`, `blockman/sounds/` — Asset packs.

## Hotspots
1. `blockman/bedwars.html` — Complex shop logic and inventory management; previous rounds noted audio / scroll issues.
2. `blockman/games.html` — Central hub linking all game modes; vulnerable to broken links if paths shift.
3. `blockman/engine/` — Core voxel rendering and controls (`PointerLockControls.js`, GLTF loaders).

## Tickets
1. `[P0] bedwars: Bedwars shop audio / item purchase click responsiveness → blockman/bedwars.html:200 → owner AI-3`
2. `[P1] gui: Mobile tap target sizing (<44px) on compact viewports (360x640) → blockman/games.html:45 → owner AI-4`
3. `[P1] assets: Missing audio assets or fallback handling in bedwars shop → blockman/bedwars.html:350 → owner AI-5`
4. `[P2] docs: Stale documentation / orphaned reports in root blockman/ folder → blockman/ai7-report.md → owner AI-7`

## Size snapshot (top folders in `blockman/`)
- `gui`: 21.40 MB
- `blockman-go-map-template`: 8.24 MB
- `sky`: 4.15 MB
- `textures`: 3.57 MB
- `engine`: 1.87 MB
- `sounds`: 1.24 MB
- `bedwars`: 1.19 MB
- `items`: 0.86 MB
- `lang`: 0.62 MB
- **Total `blockman/` folder size**: 45.56 MB (well under the 100 MB limit).
