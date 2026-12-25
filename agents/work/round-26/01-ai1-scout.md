# AI-1 Scout — Repo Cartographer — Round 26

# AI-1 Scout — Repo Cartographer Report (Round 26)

## Repo Map

- `./blockman/index.html` (192K) — Sandbox Voxel World (3D mining/building, 60+ blocks, hotbar, inventory, crafting).
- `./blockman/parkour.html` (104K) — Parkour Mode (100 levels from Easy to Insane, map world, best times).
- `./blockman/bedwars.html` (116K) — BedWars Mode (Elves War 4v4 map, shop, team bots, bed defense).
- `./blockman/tnt-tag.html` (32K) — TNT Tag Arena Mode (fast-paced tag minigame, bomb passing, timer).
- `./blockman/games.html` (8.0K) — Game Hub / Menu (links to Parkour, BedWars, Sandbox, TNT Tag).
- `./index.html` (4.0K) — Landing page & APK download portal with web player links.
- `./BlockWorldGO.html` & `BlockWorldGO-Android13.html` (2K ea) — Mobile launcher / wrapper web views.
- `./blockman/engine/` (2.1M) — Core engine code, physics, renderers, audio controllers.
- `./blockman/textures/` (5.5M) — Block textures, UI icons, atlas images.
- `./blockman/gui/` (23M) — Graphical interface assets, menu backdrops, buttons.
- `./blockman/sky/` (4.2M) — Cubemaps, sun/moon phases, skyboxes.
- `./blockman/items/` (1.5M) — Item icons and tools.
- `./blockman/sounds/` (1.5M) — Sound effects (footsteps, break, hit, shop).
- `./blockman/blockman-go-map-template/` (30M) — Map templates and world assets.

## Hotspots

1. **`download/BlockWorldGO.apk` & `download/Luanti.apk` referenced in `index.html`**:
   `index.html` has direct download links to `download/BlockWorldGO.apk` and `download/Luanti.apk`, but neither file exists in the repository. Clicking them results in 404 errors.
2. **Heavy assets folder (`blockman/blockman-go-map-template/` and `blockman/gui/`)**:
   These two directories take up 53MB out of the total repo size, nearing the 100MB repository limit.
3. **Multiple entry points (`index.html` vs `blockman/games.html` vs `blockman/index.html`)**:
   Navigation links across root `index.html` and `blockman/games.html` can sometimes confuse users regarding whether they are downloading an APK or playing in-browser.

## Tickets

1. `[P0] landing: index.html links to missing APK downloads (download/BlockWorldGO.apk, download/Luanti.apk) resulting in 404 → index.html:33 → owner AI-2/AI-3`
2. `[P1] assets: blockman/blockman-go-map-template/ and gui/ approach 53MB storage limit → blockman/blockman-go-map-template/ → owner AI-5`
3. `[P1] navigation: Root index.html links to blockman/parkour.html & blockman/tnt-tag.html via relative vs direct paths inconsistently → index.html:28 → owner AI-4`

## Size Snapshot (Top Folders by Size)

1. `blockman/blockman-go-map-template` — 30 MB
2. `blockman/gui` — 23 MB
3. `blockman/textures` — 5.5 MB
4. `blockman/sky` — 4.2 MB
5. `agents` — 4.3 MB
6. `blockman/engine` — 2.1 MB
7. `blockman/recipes` — 1.8 MB
8. `blockman/items` — 1.5 MB
9. `blockman/sounds` — 1.5 MB
10. `blockman/bedwars` — 1.3 MB
