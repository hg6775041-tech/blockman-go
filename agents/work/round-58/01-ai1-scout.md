# AI-1 Scout — Repo Cartographer — Round 58

# AI-1 Scout Report — Round 58

## Repo Map
- `blockman/index.html` (191 KB) — Sandbox Voxel World entry point (60+ blocks, crafting, inventory, multiplayer).
- `blockman/games.html` (7.8 KB) — Game selection menu hub linking all 4 game modes.
- `blockman/bedwars.html` (116 KB) — BedWars 4v4 (Elves War map, shops, team beds, bots).
- `blockman/parkour.html` (101 KB) — Parkour mode (100 levels + full map world, best times).
- `blockman/tnt-tag.html` (33 KB) — TNT Tag Arena minigame (bomb passing, elimination timer).
- `blockman/textures/` (3.57 MB) — Minecraft-style block and item textures.
- `blockman/items/` (0.86 MB) — Item icons and sprites.
- `blockman/sky/` (4.15 MB) — Skybox cubemap images.
- `blockman/sounds/` (1.24 MB) — Audio effects (jump, break, place, explosion).
- `blockman/gui/` (21.59 MB) — GUI overlays, icons, hud elements, controls.
- `blockman/blockman-go-map-template/` (8.24 MB) — Template map and world structures.
- `blockman/engine/` (1.87 MB) — Core game engine scripts.

## Hotspots
1. `blockman/bedwars.html` — Complex shop & audio state management; potential audio loading failures or missing item shop icons on small screens.
2. `blockman/index.html` — Large monolith file with heavy canvas rendering, pointer lock, and touch controls.
3. `blockman/parkour.html` — Touch control button sizing and layout on narrow mobile screens (360x640).

## Tickets
1. `[P1] bedwars: BedWars shop scrolling or touch tap targets on 360x640 viewport → blockman/bedwars.html:120 → owner AI-4`
2. `[P1] tnt-tag: Verify mobile button tap targets meet 44px minimum → blockman/tnt-tag.html:85 → owner AI-4`
3. `[P2] gui: Heavy GUI asset folder size check against 100MB limit → blockman/gui/ → owner AI-5`
4. `[P2] index: Canvas sizing on landscape mobile (800x360) orientation change → blockman/index.html:450 → owner AI-4`

## Size Snapshot (Top Folders)
- `blockman/gui`: 21.59 MB
- `blockman/blockman-go-map-template`: 8.24 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/engine`: 1.87 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- `blockman/items`: 0.86 MB
- **Total `blockman/` folder size**: ~42 MB (well under the 100 MB repo limit).
