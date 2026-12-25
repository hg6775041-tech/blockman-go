# AI-1 Scout Report — Round 30

## Repo map
- `blockman/index.html`: Main voxel sandbox entry point & gameplay UI.
- `blockman/games.html`: Game mode lobby hub (BedWars, Parkour, TNT Tag, Sandbox).
- `blockman/bedwars.html`: BedWars tactical combat mode.
- `blockman/parkour.html`: Parkour vertical jumping challenge mode.
- `blockman/tnt-tag.html`: Fast-paced elimination tag mini-game.
- `blockman/textures/`: Minecraft-style block and item pixel art textures (~3.6 MB).
- `blockman/gui/`: Game UI HUD and screen imagesets (~21.6 MB).
- `blockman/sky/`: Cubemap textures for environment skies (~4.2 MB).
- `blockman/sounds/`: Audio effects for gameplay actions (~1.2 MB).
- `blockman/engine/`: Engine and configuration assets (~1.9 MB).

## Hotspots
1. `blockman/gui/`: Large asset folder dominating repo size (~21.6 MB out of ~45 MB total).
2. `blockman/bedwars.html` & `blockman/index.html`: Complex UI overlays and mobile touch control states prone to tap target crowding on small screens (360x640).
3. `blockman/games.html`: Central routing hub linking all mini-games; prone to broken relative paths if subpages move.

## Tickets
- [P0] bedwars: BedWars shop scroll and audio toggles → blockman/bedwars.html:150 → owner AI-3
- [P1] ui: Mobile tap target size under 44px on hud buttons → blockman/index.html:85 → owner AI-4
- [P2] assets: Large gui imageset assets approaching folder growth threshold → blockman/gui/imageset/ → owner AI-5

## Size snapshot
- gui: 21.59 MB
- blockman-go-map-template: 8.24 MB
- sky: 4.15 MB
- textures: 3.57 MB
- engine: 1.87 MB
- sounds: 1.24 MB
- bedwars: 1.19 MB
- items: 0.86 MB
- Total blockman folder: ~45.3 MB (well under the 100 MB limit).
