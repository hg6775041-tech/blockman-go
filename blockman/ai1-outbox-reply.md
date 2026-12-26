# AI-1 Scout Report — Round 39

## Repo map
- `blockman/index.html` — Main splash screen / launcher / hub.
- `blockman/games.html` — Game mode selection lobby (BedWars, Parkour, TNT Tag, Sandbox).
- `blockman/bedwars.html` — BedWars tactical PvP multiplayer match arena.
- `blockman/parkour.html` — Parkour vertical obstacle course game mode.
- `blockman/tnt-tag.html` — TNT Tag fast-paced survival minigame.
- `blockman/gui/` — UI buttons, icons, HUD elements, menus.
- `blockman/textures/` — Block textures, terrain, particle graphics.
- `blockman/sky/` — Cubemap and skybox atmosphere textures.
- `blockman/sounds/` — SFX and audio assets.
- `blockman/items/` — Weapon, tool, and consumable icons/models.
- `blockman/engine/` — Core game engine scripts and physics helpers.

## Hotspots
- `blockman/bedwars.html` — Complex match state, shop scroll handlers, audio triggers.
- `blockman/parkour.html` — D-pad controls and mobile touch handling.
- `blockman/tnt-tag.html` — Camera tracking and timer tick updates.
- `blockman/gui/` — Large folder size (21.59 MB), potential uncompressed or redundant assets.

## Size snapshot (Top folders in `blockman/`)
1. `blockman/gui/` — 21.59 MB
2. `blockman/blockman-go-map-template/` — 8.24 MB
3. `blockman/sky/` — 4.15 MB
4. `blockman/textures/` — 3.57 MB
5. `blockman/engine/` — 1.87 MB
6. `blockman/sounds/` — 1.24 MB
7. `blockman/bedwars/` — 1.19 MB
8. `blockman/items/` — 0.86 MB

## Tickets
1. `[P1] gui: Large GUI asset volume contributing to repository bloat → blockman/gui/ → owner AI-5`
2. `[P1] bedwars: Ensure mobile shop scroll and audio triggers handle touch events without clipping → blockman/bedwars.html → owner AI-3`
3. `[P2] parkour: Verify d-pad and jump tap targets meet minimum 44px mobile guidelines → blockman/parkour.html → owner AI-4`
4. `[P2] tnt-tag: Check camera positioning and explosion feedback on smaller mobile viewports → blockman/tnt-tag.html → owner AI-4`
