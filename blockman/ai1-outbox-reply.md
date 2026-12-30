## Repo map

- `blockman/index.html` — Main landing / hub page for BlockWorld GO.
- `blockman/games.html` — Game mode selection hub.
- `blockman/bedwars.html` — BedWars minigame entry point.
- `blockman/parkour.html` — Parkour minigame entry point.
- `blockman/tnt-tag.html` — TNT Tag minigame entry point.
- `blockman/gui/` — UI overlays, HUDs, buttons, and icons.
- `blockman/textures/` — Block and item textures (Minecraft style).
- `blockman/items/` — Item icons and definitions.
- `blockman/sky/` — Skybox textures and cubemap assets.
- `blockman/sounds/` — Audio effects and sound files.
- `blockman/engine/` — Core game engine modules and utilities.
- `blockman/blockman-go-map-template/` — Map templates and structure data.

## Hotspots

- `blockman/games.html` — Links and mode loaders; verify href paths to avoid 404s.
- `blockman/bedwars` — Complex shop, audio, and asset handling.
- `blockman/gui/` — Large folder containing UI graphics; check for mobile scaling and overflow issues.
- `blockman/engine/` — Core game loop and rendering pipeline.

## Tickets

1. `[P1] gui: potential mobile overflow on smaller screens (360x640) → blockman/gui/ → owner AI-4`
2. `[P1] bedwars: check shop audio and asset references for missing files → blockman/bedwars/ → owner AI-3`
3. `[P2] games: verify all href targets in games.html match existing html filenames → blockman/games.html → owner AI-2`

## Size snapshot (Top folders by MB under blockman/)

- `blockman/gui`: 21.59 MB
- `blockman/blockman-go-map-template`: 8.24 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/engine`: 1.87 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- `blockman/items`: 0.86 MB
- `blockman/lang`: 0.62 MB
- `blockman/settings`: 0.29 MB
- `blockman/textures-bg`: 0.28 MB
- `blockman/models`: 0.13 MB
- `blockman/recipes`: 0.13 MB
- `blockman/hotbar`: 0.09 MB
- `blockman/parkour`: 0.07 MB
- `blockman/fonts`: 0.06 MB
