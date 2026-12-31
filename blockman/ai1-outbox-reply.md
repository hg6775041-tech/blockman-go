# AI-1 Scout Report — Round 80

## Repo map
- `blockman/index.html` — Main landing / hub page for Blockman GO sandbox games.
- `blockman/games.html` — Game selector menu for switching between game modes.
- `blockman/bedwars.html` — BedWars multiplayer/solo minigame mode.
- `blockman/parkour.html` — Parkour obstacle course game mode.
- `blockman/tnt-tag.html` — TNT Tag quick mini-game mode.
- `blockman/gui/` — Graphical user interface overlays, HUD elements, and touch controls.
- `blockman/textures/` — Block and item voxel textures (Minecraft-style PNGs).
- `blockman/items/` — Icon and item sprite sheets/images.
- `blockman/sky/` — Cubemap and skybox textures.
- `blockman/sounds/` — Audio effects (jump, hit, explosion, click).
- `blockman/engine/` — Core voxel rendering, physics, and game engine scripts.

## Hotspots
- `blockman/bedwars.html` — Complex shop logic and audio/asset binding that frequently encounters loading or reference warnings.
- `blockman/tnt-tag.html` — Camera and mobile control touch mapping.
- `BlockWorldGO.html` & `BlockWorldGO-Android13.html` — External landing templates referencing missing APK files.

## Tickets
1. `[P1] gui: Missing APK download targets referenced in root HTML landing pages → BlockWorldGO.html:52 → owner AI-3`
2. `[P2] bedwars: BedWars shop scroll and sound asset reference warnings → blockman/bedwars.html:210 → owner AI-3`
3. `[P2] mobile: Touch control tap target sizing in mobile viewports → blockman/gui/dpad.js → owner AI-4`

## Size snapshot (Top folders in blockman/)
- `gui/`: 21.59 MB
- `blockman-go-map-template/`: 8.24 MB
- `sky/`: 4.15 MB
- `textures/`: 3.57 MB
- `engine/`: 1.87 MB
- `sounds/`: 1.24 MB
- `bedwars/`: 1.19 MB
- `items/`: 0.86 MB
- `lang/`: 0.62 MB
- `settings/`: 0.29 MB
- `textures-bg/`: 0.28 MB
