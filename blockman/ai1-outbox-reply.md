# AI-1 Scout Report — Round 27

## Repo map
- `blockman/index.html` — Voxel sandbox game (world generation, inventory, crafting, multiplayer HUD).
- `blockman/bedwars.html` — BedWars 4v4 mode (Elves War map, shop, team bots, generators).
- `blockman/parkour.html` — Parkour mode (100 levels, timer, checkpoint system).
- `blockman/tnt-tag.html` — TNT Tag minigame arena (bomb passing, timer, elimination).
- `blockman/games.html` — Hub game selector menu linking all four modes.
- `blockman/textures/`, `blockman/sky/`, `blockman/sounds/`, `blockman/items/`, `blockman/gui/`, `blockman/engine/` — Asset and engine resource directories.

## Hotspots
1. `blockman/bedwars.html` — Complex shop & audio initialization state; prone to runtime issues on fast clicks or mobile viewports.
2. `blockman/index.html` — Large monolithic file combining rendering loop, inventory state, and voxel physics.
3. `blockman/games.html` — Hub navigation entry point; must remain responsive across screen sizes.

## Tickets
1. `[P1] ui: Mobile tap target size or scrolling in BedWars shop modal` → `blockman/bedwars.html` → owner AI-4
2. `[P1] gameplay: Ensure BedWars bot combat loops don't throw null reference errors when target beds are destroyed` → `blockman/bedwars.html` → owner AI-3
3. `[P2] assets: Verify audio context resume behavior on iOS/Android WebViews` → `blockman/bedwars.html` → owner AI-5

## Size snapshot
- `gui`: ~21.6 MB
- `blockman-go-map-template`: ~8.2 MB
- `sky`: ~4.2 MB
- `textures`: ~3.6 MB
- `engine`: ~1.9 MB
- `sounds`: ~1.2 MB
- `bedwars`: ~1.2 MB
- `items`: ~0.9 MB
- Total `blockman/` folder is well under the 100 MB budget.
