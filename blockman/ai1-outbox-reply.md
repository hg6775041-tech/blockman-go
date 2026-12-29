# AI-1 Scout Report — Round 65

## Repo map

- `./blockman/games.html` — Central game mode launcher / menu.
- `./blockman/index.html` — Sandbox Voxel World (survival/creative, crafting, multiplayer, inventory, chat).
- `./blockman/bedwars.html` — BedWars 4v4 minigame (Elves War map, shop, team bots, bed defense).
- `./blockman/parkour.html` — Parkour minigame (100 levels, leaderboard/times, custom skin/cube map).
- `./blockman/tnt-tag.html` — TNT Tag minigame (fast-paced tag arena, bomb pass, timer).
- `./blockman/engine/` — Core game engine and math libraries.
- `./blockman/gui/` — GUI assets, icons, hud elements (23MB).
- `./blockman/textures/`, `./blockman/textures-bg/` — Block and environment textures (6.0MB total).
- `./blockman/items/`, `./blockman/recipes/` — Item icons and crafting recipes.
- `./blockman/sky/`, `./blockman/sounds/` — Skyboxes and sound effects.
- `./blockman/blockman-go-map-template/` — Map assets and templates (30MB).
- `./agents/` — AI team loop controller, roles, and round artifacts.

## Hotspots

1. `./blockman/index.html` (~196KB single file) — Complex monolithic sandbox logic combining rendering, physics, UI, and networking. Highly prone to regressions or mobile overflow.
2. `./blockman/bedwars.html` (~120KB single file) — Complex game loop with bot AI, shop UI, and combat state management.
3. `./blockman/blockman-go-map-template/` (30MB) — Large folder asset store that can quickly inflate bundle size if not monitored.

## Tickets

1. [P0] ui: mobile tap target size on game menu cards → `blockman/games.html:36` → owner AI-4
2. [P1] bedwars: check for unhandled audio play errors during rapid shop purchases → `blockman/bedwars.html` → owner AI-3
3. [P1] sandbox: potential memory growth in particle/mob cleanup loops → `blockman/index.html` → owner AI-3
4. [P2] docs: clean up orphaned ai2-repro markdown files in blockman root → `blockman/ai2-repro-*` → owner AI-7

## Size snapshot

- `blockman/blockman-go-map-template`: 30M
- `blockman/gui`: 23M
- `agents/work`: 9.4M
- `blockman/textures`: 5.5M
- `blockman/sky`: 4.2M
- `blockman/engine`: 2.1M
- `blockman/recipes`: 1.8M
- `blockman/bedwars`: 1.3M
- `blockman/items`: 1.5M
- `blockman/sounds`: 1.5M
- `blockman/lang`: 656K
- `blockman/textures-bg`: 520K
- `blockman/settings`: 352K
- `blockman/models`: 144K
- `blockman/parkour`: 84K
