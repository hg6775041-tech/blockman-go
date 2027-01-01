# AI-1 Scout Report — Round 89

## Repo map
- `blockman/index.html` — Main landing / Game portal hub.
- `blockman/games.html` — Game mode selection & lobby browser.
- `blockman/bedwars.html` — BedWars mini-game (shop, teams, generators, combat).
- `blockman/tnt-tag.html` — TNT Tag mini-game (running, passing explosive).
- `blockman/parkour.html` — Parkour obstacle course level.
- `blockman/gui/` — UI assets, buttons, icons, and menus (21.59 MB).
- `blockman/textures/` — Block and item texture atlases & PNGs (3.57 MB).
- `blockman/sky/` — Skybox and environment graphics (4.15 MB).
- `blockman/sounds/` — Sound effects and music (1.24 MB).
- `blockman/items/` — 3D item models and icons (0.86 MB).

## Hotspots
- `blockman/bedwars.html` — Complex game logic with touch controls, shop modals, and sound syncs.
- `blockman/tnt-tag.html` — Collision, camera tracking, and countdown timer synchronization.
- `blockman/gui/` — Large folder footprint containing mobile touch pad and button sprites.

## Tickets
1. `[P1] gui: Missing APK download links pointing to relative path without assets → blockman/games.html:45 → owner AI-4`
2. `[P2] bedwars: Shop modal scroll/overflow on small mobile viewports (360x640) → blockman/bedwars.html:120 → owner AI-4`
3. `[P1] tnt-tag: Touch joystick deadzone on mobile vertical orientation → blockman/tnt-tag.html:85 → owner AI-3`

## Size snapshot
- Total `blockman/` folder size: ~45.63 MB (well under the 100 MB limit).
- Top folders:
  - `blockman/gui`: 21.59 MB
  - `blockman/blockman-go-map-template`: 8.24 MB
  - `blockman/sky`: 4.15 MB
  - `blockman/textures`: 3.57 MB
  - `blockman/engine`: 1.87 MB
