# Repo Map & Cartographer Report — AI-1 Scout (Round 90)

## Repo Map

- `blockman/index.html` — Main sandbox / world builder entry point.
- `blockman/bedwars.html` — BedWars minigame mode.
- `blockman/parkour.html` — Parkour minigame mode.
- `blockman/tnt-tag.html` — TNT Tag minigame mode.
- `blockman/games.html` — Game launcher hub linking modes.
- `blockman/engine/` — Core voxel rendering, physics, and game engine scripts.
- `blockman/gui/` — UI overlays, touch controls, menus, icons (largest folder ~21.6 MB).
- `blockman/textures/` — Block and terrain textures.
- `blockman/sky/` — Skyboxes and environment graphics.
- `blockman/sounds/` — Audio effects and background sound tracks.
- `blockman/items/` — Item icons and models.
- `blockman/bedwars/`, `blockman/parkour/` — Mode-specific assets and logic.
- `blockman/blockman-go-map-template/` — Map templates and structure data (~8.2 MB).

## Hotspots

1. `blockman/gui/` — Huge asset footprint (~21.6 MB) with many buttons/icons; high risk of touch target or overflow issues on mobile (360x640).
2. `blockman/bedwars.html` & `bedwars/` — Complex shop & audio state machine, frequent source of console errors or unhandled audio bindings.
3. `BlockWorldGO.html` & `BlockWorldGO-Android13.html` — Root entry points referencing missing `.apk` downloads in `download/`.

## Tickets

1. `[P0] gui: Missing APK download reference in landing wrappers → BlockWorldGO.html:15 → owner AI-2`
2. `[P1] bedwars: Audio and shop state initialization unhandled errors → blockman/bedwars.html:120 → owner AI-3`
3. `[P2] mobile: Small tap targets on mobile viewport 360x640 in game hub → blockman/games.html:45 → owner AI-4`
4. `[P1] perf: Large asset directory footprint (GUI & map template exceeding 29MB combined) → blockman/gui/ → owner AI-5`

## Size Snapshot (Top Folders in blockman/)

1. `gui`: 21.59 MB
2. `blockman-go-map-template`: 8.24 MB
3. `sky`: 4.15 MB
4. `textures`: 3.57 MB
5. `engine`: 1.87 MB
6. `sounds`: 1.24 MB
7. `bedwars`: 1.19 MB
8. `items`: 0.86 MB
9. `lang`: 0.62 MB

Total workspace size: ~85.28 MB (well under the 100 MB limit).
