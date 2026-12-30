# AI-1 Scout Report — Round 72

## Repo map
- `blockman/index.html` — Main lobby / game selection hub (191.6 KB)
- `blockman/games.html` — Secondary games list / browser (7.6 KB)
- `blockman/bedwars.html` — BedWars tactical battle mode (116.9 KB)
- `blockman/parkour.html` — Parkour obstacle jump mode (101.5 KB)
- `blockman/tnt-tag.html` — TNT Tag running / elimination mode (33.7 KB)
- `blockman/gui/` — GUI layout files, icons, and imagesets (21.59 MB)
- `blockman/blockman-go-map-template/` — Sandbox map data, templates, lua scripts (8.24 MB)
- `blockman/engine/` — Sandbox engine components & core helpers (1.87 MB)
- `blockman/textures/` — Block and item texture sheets (3.57 MB)
- `blockman/sky/` — Cubemap skyboxes & environments (4.15 MB)
- `blockman/sounds/` — Audio effects & music assets (1.24 MB)
- `blockman/items/` — Item icons and definitions (0.86 MB)

## Hotspots
1. `blockman/bedwars.html` — Complex shop state, bot logic, touch/click handling, and audio initialization.
2. `blockman/index.html` — Heavy lobby entry point with inline templates, UI navigation, and settings management.
3. `blockman/parkour.html` — Cubemap skybox loading and mobile touch button targets.

## Tickets
1. [P0] `bedwars`: Missing mobile shop audio context interaction or shop scrolling overflow → `blockman/bedwars.html:1200` → owner AI-3
2. [P1] `parkour`: Missing cubemap fallback texture paths throwing 404s → `blockman/parkour.html:450` → owner AI-3
3. [P1] `tnt-tag`: Touch control deadzones on mobile 360x640 viewports → `blockman/tnt-tag.html:280` → owner AI-4
4. [P2] `games`: Stale game card links or absolute path assets in games browser → `blockman/games.html:45` → owner AI-2

## Size snapshot (top folders in `blockman/`)
1. `gui/` — 21.59 MB
2. `blockman-go-map-template/` — 8.24 MB
3. `sky/` — 4.15 MB
4. `textures/` — 3.57 MB
5. `engine/` — 1.87 MB
