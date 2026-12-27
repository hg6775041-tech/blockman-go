# AI-1 Scout Report — Round 45

## Repo map
- `blockman/index.html` — Main landing / Game portal launcher
- `blockman/games.html` — Game modes selector hub
- `blockman/bedwars.html` — BedWars multiplayer/solo block game mode
- `blockman/parkour.html` — Parkour obstacle course mode
- `blockman/tnt-tag.html` — TNT Tag mini-game mode
- `blockman/gui/` — GUI assets, icons, hud components (~21.6 MB)
- `blockman/textures/` — Block and world textures (~3.6 MB)
- `blockman/sky/` — Skybox textures (~4.2 MB)
- `blockman/sounds/` — Sound effects (~1.2 MB)
- `blockman/items/` — Item icons and models (~0.9 MB)
- `blockman/blockman-go-map-template/` — Map templates and JSON files (~8.2 MB)

## Hotspots
1. `blockman/gui/` — Largest folder (~21.6 MB), contains many PNG/GUI sprites prone to duplication or unused artifacts.
2. `blockman/blockman-go-map-template/` — Large map template folder (~8.2 MB).
3. `blockman/bedwars.html` & `blockman/bedwars/` — Complex game mode logic, asset loading, shop mechanics, and audio references.

## Tickets
- [P1] gui: Large GUI asset volume and potential orphaned files in `blockman/gui/` → `blockman/gui/` → owner AI-5
- [P1] bedwars: Check audio and shop scroll container overflow / touch targets on mobile viewports → `blockman/bedwars.html` → owner AI-4
- [P2] docs: Clean up temporary report/reply artifacts in root `blockman/` folder → `blockman/` → owner AI-7

## Size snapshot (Top folders in `blockman/`)
1. `gui`: 21.59 MB
2. `blockman-go-map-template`: 8.24 MB
3. `sky`: 4.15 MB
4. `textures`: 3.57 MB
5. `engine`: 1.87 MB
6. `sounds`: 1.24 MB
7. `bedwars`: 1.19 MB
8. `items`: 0.86 MB
9. `lang`: 0.62 MB
10. `three.min.js`: 0.58 MB
