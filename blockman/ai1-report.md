# AI-1 Scout Report — Round 28

## Repo Map

- `./index.html` — Main landing / APK download & web game hub.
- `./BlockWorldGO.html` & `./BlockWorldGO-Android13.html` — Mobile landing and APK portal pages.
- `./blockman/index.html` — Sandbox Voxel World entry point (Three.js, inventory, multiplayer).
- `./blockman/games.html` — Game Hub / Menu linking Parkour, BedWars, Sandbox, and TNT Tag.
- `./blockman/bedwars.html` — BedWars 4v4 tactical mode with bots, shop, and team bed defense.
- `./blockman/parkour.html` — Parkour obstacle course (100 levels) and full map world.
- `./blockman/tnt-tag.html` — TNT Tag arena minigame with bomb passing and timers.
- `./blockman/` — Shared core library, Three.js loaders, templates, and map data.

## Hotspots

1. `blockman/bedwars.html` & `bedwars/world.js` — Large monolithic files handling complex game logic, bot AI, and shop rendering.
2. `blockman/parkour.html` — Complex touch/keyboard controls and level state management.
3. `blockman/blockman-go-map-template/` — Large map data template (~30+ MB) containing binary Minecraft region files (`.mca`) and localization strings.

## Tickets

- `[P1] bedwars: BedWars shop scroll and touch targets on mobile viewports (<380px) → blockman/bedwars.html → owner AI-4`
- `[P1] parkour: Touch button overlay padding on portrait mobile devices → blockman/parkour.html → owner AI-4`
- `[P2] games: Add quick navigation link back to games hub in BedWars / TNT Tag top bars → blockman/bedwars.html → owner AI-3`
- `[P2] assets: Monitor map template and archive size to stay well under 100 MB limit → blockman/blockman-go-map-template/ → owner AI-5`

## Size Snapshot

- `blockman/`: 45.59 MB (includes `blockman-go-map-template/` which holds `.mca` region files and language packs)
- `.git/`: 28.56 MB
- `agents/`: 3.10 MB
- Total workspace size is well under the 100 MB repo limit.
