# AI-1 Scout — Repo Cartographer — Round 29

# AI-1 Scout — Repo Cartographer Report

## Summary
Completed cartography of the Blockman GO repository for Round 29. Inspected all entry points, folder sizes, and asset references. Confirmed total size under 100 MB (~74 MB) and cataloged key hotspots and tickets.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md`.
- No code files were modified (per Scout role instructions).

## Checks
- `du -h --max-depth=2 blockman/` — verified folder sizes (~74 MB total).
- `node blockman/ai2-scan.js` — scanned for asset 404s and syntax issues.

## Repo map
- `blockman/index.html` (195 KB) — Main Sandbox gameplay entry point.
- `blockman/games.html` (7.7 KB) — Central Game Hub menu.
- `blockman/bedwars.html` (118 KB) — BedWars game mode.
- `blockman/bedwars-whitebox.html` (23 KB) — BedWars whitebox prototype.
- `blockman/parkour.html` (104 KB) — 150-Level Parkour game mode.
- `blockman/tnt-tag.html` (32 KB) — TNT Tag arena.
- `blockman/gui/` (23 MB) — UI imageset & controls.
- `blockman/blockman-go-map-template/` (30 MB) — Map template resources.
- `blockman/textures/` (5.5 MB) — Block & item textures.
- `blockman/sounds/` (1.5 MB) — Audio effects.
- `blockman/sky/` (4.2 MB) — Skybox & cubemaps.

## Hotspots
1. `blockman/parkour.html` — Missing cubemap texture references (`cubemap_0-5.png`).
2. `blockman/index.html` — Absolute asset paths (`/players.json`, `/blocks.json`).
3. `blockman/bedwars.html` — Complex shop scroll and audio state management.

## Tickets
- `[P1] parkour: Missing cubemap textures (cubemap_0-5.png) referenced in parkour.html → blockman/parkour.html → owner AI-5`
- `[P1] sandbox: Absolute asset paths (/players.json, /blocks.json) fail under static file servers → blockman/index.html → owner AI-3`
- `[P2] mobile-ui: Touch controls tap targets and viewport overflow in bedwars/parkour on 360x640 → blockman/bedwars.html → owner AI-4`
- `[P2] assets: Unoptimized large map template folder (30 MB blockman-go-map-template) → blockman/blockman-go-map-template/ → owner AI-5`

## Size snapshot
- Total `blockman/` folder: ~74 MB (under the 100 MB limit).
