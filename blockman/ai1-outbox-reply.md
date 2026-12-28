# AI-1 Scout Report — Round 59

## Repo map
- `blockman/index.html`: Sandbox Voxel World (60+ blocks, crafting, inventory, multiplayer).
- `blockman/bedwars.html`: BedWars Elves War 4v4 minigame (shop, bots, bed defense).
- `blockman/parkour.html`: Parkour 100 levels & map world with timer/checkpoints.
- `blockman/tnt-tag.html`: TNT Tag Arena minigame (passing bombs, fast rounds).
- `blockman/games.html`: Unified game menu linking all 4 entry points.
- `blockman/engine/`: Core voxel engines, physics, renderers, audio.
- `blockman/textures/`, `items/`, `gui/`, `sky/`, `sounds/`: Asset packs (Minecraft-style textures, icons, UI chrome, skyboxes, audio).
- `blockman/bedwars/`, `blockman/parkour/`: Dedicated map and level data.

## Hotspots
1. `blockman/bedwars.html`: Complex UI, shop state, audio handlers, and bot AI interacting in a single large file.
2. `blockman/index.html`: Large monolithic sandbox file handling chunk generation, touch controls, inventory, and GUI overlays.
3. `blockman/tnt-tag.html`: Mobile control tap targets and camera tracking during fast-paced tag moments.

## Tickets
1. `[P1] ui: BedWars shop scroll and touch targets on narrow viewports (360x640) → blockman/bedwars.html → owner AI-4`
2. `[P1] gameplay: Mobile tap responsiveness and joystick handle deadzone in sandbox/tnt-tag → blockman/index.html → owner AI-3`
3. `[P2] assets: Verify audio and gui asset paths across all minigames for 404 errors → blockman/bedwars.html → owner AI-2`
4. `[P2] perf: Check memory usage and unoptimized asset loaders under 100 MB limit → blockman/engine/ → owner AI-5`

## Size snapshot
- gui: 21.59 MB
- blockman-go-map-template: 8.24 MB
- textures: 3.57 MB
- sky: 4.15 MB
- engine: 1.87 MB
- sounds: 1.24 MB
- bedwars: 1.19 MB
- (root html/js): 1.21 MB
- items: 0.86 MB
- Total blockman size: 45.62 MB (well under the 100 MB limit).
