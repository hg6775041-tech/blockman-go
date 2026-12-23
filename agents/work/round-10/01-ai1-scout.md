# AI-1 Scout — Repo Cartographer — Round 10

# AI-1 Scout Report — Round 10 Repo Cartographer

## Repo map
- `blockman/index.html` — Main landing / hub / room browser entry point.
- `blockman/games.html` — Game mode selection menu (BedWars, Parkour, TNT Tag, etc.).
- `blockman/bedwars.html` — BedWars tactical multiplayer / singleplayer mode.
- `blockman/parkour.html` — Parkour jumping challenge mode.
- `blockman/tnt-tag.html` — Fast-paced tag elimination minigame.
- `blockman/bedwars-whitebox.html` — Minimalist whitebox test environment for BedWars logic.
- `blockman/engine/` — Core game engine modules, physics, rendering support.
- `blockman/gui/` — UI assets, imagesets, buttons, and HUD textures (21.40 MB).
- `blockman/textures/` — Block and world voxel textures (3.57 MB).
- `blockman/sky/` — Skyboxes, nebula cubemaps (4.15 MB).
- `blockman/sounds/` — Sound effects and audio clips (1.24 MB).
- `blockman/items/` — Item icons and manifests (0.86 MB).
- `agents/` — AI team workflow runner, states, prompts, and bridge logs.

## Hotspots
- `blockman/gui/` (21.40 MB total, contains many large PNG atlases like `gameloading.png`, `rune.png`, `box.png`) — potential memory and loading bottleneck on mobile viewports.
- `blockman/bedwars.html` & `blockman/bedwars/world.js` — complex gameplay state machine handling shop, sounds, teams, and rendering.
- `blockman/index.html` / `blockman/games.html` — mobile touch responsiveness and overflow handling across various screen aspect ratios.

## Tickets
1. `[P1] gui: Large GUI png assets in blockman/gui/imageset/ (e.g. rune.png 1.45 MB, box.png 1.18 MB) risk mobile memory pressure → blockman/gui/imageset/ → owner AI-5`
2. `[P1] bedwars: Check BedWars shop scrolling and touch tap targets on mobile viewports (360x640) → blockman/bedwars.html → owner AI-4`
3. `[P2] engine: Verify sound initialization and audio context fallback handling in bedwars.html and tnt-tag.html → blockman/bedwars.html → owner AI-3`

## Size snapshot (Top folders by MB)
- `blockman/`: 45.55 MB
- `.git/`: 27.76 MB
- `agents/`: 1.47 MB
- `tools/`: 0.11 MB
- `design/`: 0.03 MB
- `docs/`: 0.01 MB
- `licenses/`: 0.01 MB
- `.github/`: 0.00 MB
