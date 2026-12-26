# AI-1 Scout — Repo Cartographer — Round 40

# AI-1 Scout (Repo Cartographer) — Round 40 Report

## Repo map
- `blockman/index.html`: Main Blockman GO sandbox hub & launcher (0.19 MB)
- `blockman/bedwars.html`: BedWars tactical minigame mode (0.11 MB)
- `blockman/parkour.html`: Parkour obstacle course minigame mode (0.10 MB)
- `blockman/tnt-tag.html`: TNT Tag fast-paced elimination minigame mode (0.03 MB)
- `blockman/games.html`: Game browser and catalog listing mode hubs (0.01 MB)
- `blockman/gui/`: Graphical user interface assets, HUD elements, buttons, mobile controls (21.59 MB)
- `blockman/blockman-go-map-template/`: Sandbox map template assets and structure (8.24 MB)
- `blockman/sky/`: Skybox textures and panoramic environments (4.15 MB)
- `blockman/textures/`: Voxel and block surface textures (3.57 MB)
- `blockman/sounds/`: Audio effects and soundtracks (1.24 MB)
- `blockman/bedwars/`: BedWars specific assets and configurations (1.19 MB)
- `blockman/items/`: Item icons and 3D item textures (0.86 MB)

## Hotspots
- `blockman/index.html`: Central integration point for world generation, inventory, HUD, and mobile controls; frequently modified.
- `blockman/gui/`: Large folder containing numerous UI touch buttons and HUD overlays prone to mobile scaling and tap target regressions.
- `blockman/bedwars.html` & `blockman/parkour.html`: Complex minigame logic and rendering loops prone to audio context or state sync issues.

## Tickets
1. `[P1] gui: Mobile virtual joystick and tap buttons have overlapping layouts and sub-44px touch targets on 360x640 viewports → blockman/index.html:150 → owner AI-4`
2. `[P1] audio: BedWars and minigames audio initialization can throw uncaught warnings/errors if AudioContext requires user gesture interaction → blockman/bedwars.html:85 → owner AI-3`
3. `[P2] cleanup: Accumulated AI session reports and temp repro files inside blockman/ root folder clutter repository workspace → blockman/ai2-repro/ → owner AI-5`
4. `[P2] games: game catalog metadata in games.html or launcher cards may reference outdated relative paths or missing preview images → blockman/games.html:40 → owner AI-2`

## Size snapshot (Top folders by MB)
- `blockman/`: 45.60 MB
- `agents/`: 4.18 MB
- `tools/`: 0.11 MB
- `design/`: 0.03 MB
- `docs/`: 0.01 MB
- `licenses/`: 0.01 MB
- **Total repo size**: ~50 MB (well under the 100 MB limit).
