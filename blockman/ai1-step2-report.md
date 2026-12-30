# AI-1 Scout Report — Round 76

## Repo Map
- `blockman/index.html` (191.6 KB) — Main sandbox lobby / editor / voxel world explorer.
- `blockman/bedwars.html` (116.9 KB) — BedWars mini-game mode with shops, generators, and teams.
- `blockman/parkour.html` (101.5 KB) — Parkour obstacle course level with timer and checkpoint logic.
- `blockman/tnt-tag.html` (33.7 KB) — TNT Tag multiplayer/mini-game tag mode.
- `blockman/games.html` (7.6 KB) — Game selection portal hub linking to all modes.
- `blockman/textures/` (3.57 MB) — Voxel textures and block face images.
- `blockman/sounds/` (1.24 MB) — Sound effects for blocks, combat, and UI clicks.
- `blockman/items/` (0.86 MB) — Item icons and weapon sprites.
- `blockman/sky/` (4.15 MB) — Skybox textures and panoramic cubemaps.
- `blockman/gui/` (21.59 MB) — GUI overlays, touch controls, menus, and HUD elements.
- `blockman/bedwars/`, `blockman/parkour/`, `blockman/tnt-tag/` — Mode-specific assets and scripts.

## Hotspots
1. `blockman/gui/` — Accounts for ~21.6 MB (nearly half of `blockman/`), prone to bloating or duplicate asset references if new UI elements are added without consolidation.
2. `blockman/index.html` — Large single-file sandbox controller containing extensive inline/script game logic.
3. `blockman/` root folder clutter — Accumulation of over 60 past AI report, reply, and log markdown files that should be cleaned up or ignored.

## Tickets
- `[P1] gui: Excessive clutter of generated AI report/reply markdown files in blockman/ root → blockman/*.md → owner AI-5`
- `[P1] gameplay: BedWars shop or mobile touch controls need tap-target & overflow verification across small viewports → blockman/bedwars.html → owner AI-2 / AI-3 / AI-4`
- `[P2] docs: games.html link references and asset paths need verification against renamed or moved HTML entry points → blockman/games.html → owner AI-3`

## Size Snapshot (Top Folders)
- `blockman/gui`: 21.59 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- `blockman/items`: 0.86 MB
- `blockman/parkour`: 0.07 MB
- `blockman`: 45.61 MB total
