# AI-1 Scout Report — Round 20 Step 2

## Repo map
- `blockman/index.html`: Sandbox freebuild & survival mode entry point with procedural terrain and inventory UI.
- `blockman/games.html`: Arcade hub / game mode selector (Sandbox, BedWars, Parkour, TNT Tag).
- `blockman/bedwars.html`: 4v4/8v8 BedWars multiplayer tactical game mode with shop, teams, upgrades.
- `blockman/parkour.html`: 150-level parkour climb challenge with checkpoint system and mobile controls.
- `blockman/tnt-tag.html`: TNT Tag mini-game arena with fast-paced tag mechanics and countdown timer.
- `blockman/bedwars-whitebox.html`: Lightweight whitebox test bed for BedWars core mechanics.
- `blockman/gui/`: UI graphics, HUD panels, menu skins, and touch control assets (21.5 MB).
- `blockman/sky/`: Skybox textures, cubemap faces, and lighting manifests (4.1 MB).
- `blockman/textures/`: Block textures, environment tiles, and terrain atlases (3.5 MB).
- `blockman/sounds/`: Sound effects for jumping, UI clicks, hits, and ambient audio (1.2 MB).
- `blockman/items/`: Item icons, 3D model assets, and item definitions (0.8 MB).

## Hotspots
- `blockman/bedwars.html` & `blockman/parkour.html`: Large monolithic HTML/JS files (>100KB) handling complex game state, touch D-pad event listeners, and audio synthesizers.
- `blockman/gui/`: Large asset footprint (21.5 MB) containing many button states and background panels which need careful responsiveness checking across 360x640 and 1600x720.

## Tickets
1. `[P1] gui: Mobile portrait layout vertical scrolling and tap target sizing in bedwars shop modal → blockman/bedwars.html:400 → owner AI-4`
2. `[P2] audio: AudioContext autoplay policy warning on unmuted sound triggers in parkour and bedwars → blockman/parkour.html:120 → owner AI-3`
3. `[P1] hud: D-pad stick centering on small screen viewports (360x640) → blockman/index.html:180 → owner AI-4`

## Size snapshot
- `blockman/gui`: 21.59 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/sounds`: 1.24 MB
- `blockman/items`: 0.86 MB
- `blockman/models`: 0.13 MB
