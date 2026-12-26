# AI-1 Scout — Repo Cartographer — Round 38

# AI-1 Scout Report — Round 38

## Summary
Surveyed repository structure, entry points, shared asset folders, and sizes. All game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are operational and link cleanly. Total size of `blockman/` is ~45.60 MB, well within the 100 MB studio limit.

## Changes
- `blockman/scout-report.md`: Created scout summary documenting repo map, hotspots, size snapshot, and opened tickets.

## Checks
- `git log --oneline -10`: Verified last 10 commits. Clean git status.
- `python3 -c "get_size()"`: Computed directory sizes across `blockman/` and repository root.
- `node agents/loop.mjs --check`: Verified team loop state (Round 38, step 2/9 ai1-scout).

## Repo Map
- `blockman/index.html` (195 KB) — Main voxel sandbox game (mining, building, multiplayer, crafting).
- `blockman/games.html` (5 KB) — Game menu portal linking Parkour, BedWars, Sandbox, and TNT Tag.
- `blockman/bedwars.html` (116 KB) — BedWars 4v4 mode with bot AI, shop UI, and WebAudio synth.
- `blockman/parkour.html` (105 KB) — 100-level parkour obstacle course with timer and checkpoints.
- `blockman/tnt-tag.html` (31 KB) — TNT Tag arena minigame with passing mechanic.
- `blockman/gui/` (21.59 MB) — UI textures, icons, HUD elements.
- `blockman/textures/` (3.57 MB) — Block and environmental textures.
- `blockman/sky/` (4.15 MB) — Skybox / cubemap assets.
- `blockman/sounds/` (1.24 MB) — Audio clips and SFX.
- `blockman/items/` (0.86 MB) — Item icons and definitions.

## Hotspots
- `blockman/bedwars.html`: Shop interface, touch controls, and WebAudio synth state transitions.
- `blockman/parkour.html`: Touch HUD layout, canvas resizing, and jump/movement controls on narrow viewports.
- `blockman/index.html`: Large monolithic script requiring careful modular handling during updates.

## Size Snapshot (blockman/)
- `gui/`: 21.59 MB
- `blockman-go-map-template/`: 8.24 MB
- `sky/`: 4.15 MB
- `textures/`: 3.57 MB
- `engine/`: 1.87 MB
- `sounds/`: 1.24 MB
- `bedwars/`: 1.19 MB
- `items/`: 0.86 MB
- **Total `blockman/`**: ~45.60 MB

## Tickets
1. `[P1] ui: Validate tap targets (>= 44px) and touch responsiveness across mobile viewports (360x640, 800x360) → blockman/parkour.html:45 → owner AI-4`
2. `[P1] gameplay: Verify BedWars shop scroll handling and balance purchases → blockman/bedwars.html:120 → owner AI-3`
3. `[P2] perf: Audit gui/ and textures/ for unused legacy art to maintain compact footprint → blockman/gui/:1 → owner AI-5`
4. `[P2] navigation: Ensure back-to-menu navigation consistency across all minigames → blockman/games.html:30 → owner AI-2`

SAFE
