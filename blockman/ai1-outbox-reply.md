# AI-1 Scout Report — Round 29

## Repo map

- `blockman/index.html` (195 KB) — Main Sandbox gameplay entry point (Blockman GO sandbox world).
- `blockman/games.html` (7.7 KB) — Central Game Hub menu connecting all game modes.
- `blockman/bedwars.html` (118 KB) — BedWars multiplayer/practice game mode.
- `blockman/bedwars-whitebox.html` (23 KB) — BedWars prototype / whitebox arena.
- `blockman/parkour.html` (104 KB) — 150-Level Parkour game mode with checkpoints and custom map features.
- `blockman/tnt-tag.html` (32 KB) — TNT Tag mini-game arena.
- `blockman/gui/` (23 MB) — UI imageset, controls, and UI theme assets.
- `blockman/blockman-go-map-template/` (30 MB) — Map template plugins, resources, and map assets.
- `blockman/textures/` (5.5 MB) — Minecraft-style block and item textures.
- `blockman/sounds/` (1.5 MB) — Sound effects (dig, step, fire, ui, damage, bgm).
- `blockman/sky/` (4.2 MB) — Skybox and nebula cubemap assets.

## Hotspots

1. `blockman/parkour.html` — Missing cubemap texture references (`cubemap_0.png` through `cubemap_5.png`) causing potential console 404s.
2. `blockman/index.html` — References `/players.json` and `/blocks.json` with absolute leading slashes instead of relative paths.
3. `blockman/bedwars.html` — Complex shop scroll and audio state management prone to touch/mouse overflow on mobile screens.

## Tickets

- `[P1] parkour: Missing cubemap textures (cubemap_0-5.png) referenced in parkour.html → blockman/parkour.html → owner AI-5`
- `[P1] sandbox: Absolute asset paths (/players.json, /blocks.json) fail under static file servers → blockman/index.html → owner AI-3`
- `[P2] mobile-ui: Touch controls tap targets and viewport overflow in bedwars/parkour on 360x640 → blockman/bedwars.html → owner AI-4`
- `[P2] assets: Unoptimized large map template folder (30 MB blockman-go-map-template) → blockman/blockman-go-map-template/ → owner AI-5`

## Size snapshot

- Total `blockman/` folder: ~74 MB (well under the 100 MB limit).
- Top folders:
  - `blockman/blockman-go-map-template`: 30 MB
  - `blockman/gui`: 23 MB
  - `blockman/textures`: 5.5 MB
  - `blockman/sky`: 4.2 MB
  - `blockman/engine`: 2.1 MB
