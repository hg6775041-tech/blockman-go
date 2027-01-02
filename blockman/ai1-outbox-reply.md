# AI-1 Scout Report — Round 101

## Repo map
- `blockman/index.html` — Main Blockman GO sandbox landing / launcher page.
- `blockman/games.html` — Game mode hub (BedWars, Parkour, TNT Tag, Sandbox).
- `blockman/bedwars.html` — BedWars minigame mode.
- `blockman/parkour.html` — Parkour minigame mode.
- `blockman/tnt-tag.html` — TNT Tag minigame mode.
- `blockman/textures/` — Block and item texture atlases & PNGs (~5.5M).
- `blockman/gui/` — UI buttons, HUD elements, menus (~23M).
- `blockman/items/` — Item icons and 3D props (~1.5M).
- `blockman/sky/` — Skyboxes and environment maps (~4.2M).
- `blockman/engine/` — Core game engine / voxel physics scripts (~2.1M).
- `blockman/blockman-go-map-template/` — Map templates and structure data (~30M).

## Hotspots
1. `blockman/gui/` & `blockman/blockman-go-map-template/` — Largest folders taking up the majority of repo storage.
2. `blockman/games.html` — Potential dead links or missing href targets across minigame modes.
3. `BlockWorldGO.html` / `BlockWorldGO-Android13.html` — References missing APK downloads (`download/BlockWorldGO.apk?v=22`).

## Tickets
1. [P1] games: Missing or outdated APK download links in landing pages → `BlockWorldGO.html:45` → owner AI-3
2. [P2] gui: Heavy asset folder size in `blockman/gui` approaching optimization limits → `blockman/gui/` → owner AI-5
3. [P1] bedwars: Check for unhandled audio/shop UI assets in BedWars mode → `blockman/bedwars.html` → owner AI-3
4. [P2] mobile: Ensure tap targets on mobile viewports meet 44px minimum → `blockman/games.html` → owner AI-4

## Size snapshot
- Top folders by size:
  1. `blockman/blockman-go-map-template` (~30M)
  2. `blockman/gui` (~23M)
  3. `blockman/textures` (~5.5M)
  4. `blockman/sky` (~4.2M)
  5. `blockman/engine` (~2.1M)
