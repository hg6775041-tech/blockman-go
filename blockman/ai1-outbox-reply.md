# AI-1 Scout Report — Round 46

## Repo map
- `blockman/index.html` — Main sandbox voxel world (singleplayer/multiplayer, inventory, crafting, 60+ blocks).
- `blockman/bedwars.html` — BedWars 4v4 elves war mode with shop, generators, bots, and combat.
- `blockman/parkour.html` — Parkour game mode with 100 levels from Easy to Insane and checkpoints.
- `blockman/tnt-tag.html` — TNT Tag arena minigame with timer, tagging mechanic, and bots.
- `blockman/games.html` — Game menu hub linking Parkour, BedWars, Sandbox, and TNT Tag.
- `blockman/engine/` — Core voxel rendering, lighting, physics, audio, and multiplayer net code (~1.87 MB).
- `blockman/textures/`, `blockman/gui/`, `blockman/items/`, `blockman/sky/`, `blockman/sounds/` — Asset folders for Minecraft-style voxel graphics, GUI icons, skyboxes, and sound effects.

## Hotspots
- `blockman/bedwars.html` & `blockman/parkour.html`: Large monolithic HTML/JS entry points where audio contexts or shop touch handlers can occasionally throw if clicked before gesture.
- `blockman/index.html`: Complex UI overlays and mobile controls integration (d-pad / joystick).
- `blockman/gui/`: Large asset folder (21.59 MB) containing numerous PNG sprites and UI backgrounds.

## Tickets
1. `[P1] gui: BedWars shop scroll or tap targets on compact mobile view (360x640) → blockman/bedwars.html:1 → owner AI-4`
2. `[P2] sandbox: Mobile D-pad stick centering on smaller portrait screens → blockman/index.html:1 → owner AI-4`
3. `[P1] gameplay: BedWars bot pathfinding / bed defense target check edge case → blockman/bedwars.html:1 → owner AI-3`
4. `[P2] assets: Unoptimized PNG textures check in gui/ for dead/duplicate files → blockman/gui/ → owner AI-5`
5. `[P1] tnt-tag: Camera collision / spectator HUD responsiveness on small mobile viewports → blockman/tnt-tag.html:1 → owner AI-4`

## Size snapshot
- `blockman/gui`: 21.59 MB
- `blockman/blockman-go-map-template`: 8.24 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- `blockman/engine`: 1.87 MB
- Total repo size: ~75 MB (comfortably under the 100 MB limit).
