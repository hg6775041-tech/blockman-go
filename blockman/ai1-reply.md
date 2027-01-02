# Repo map — AI-1 Scout (Round 102)

- `./index.html` — Main landing / hub launcher for Blockman GO modes.
- `./bedwars.html` — BedWars mini-game mode.
- `./parkour.html` — Parkour mini-game mode.
- `./tnt-tag.html` — TNT Tag mini-game mode.
- `./games.html` — Games list / catalog page.
- `./blockman/gui/` — UI assets, buttons, icons (~21.59 MB).
- `./blockman/sky/` — Skybox and environment textures (~4.15 MB).
- `./blockman/textures/` — Block and item textures (~3.57 MB).
- `./blockman/items/` — Item icons and models (~0.86 MB).
- `./blockman/sounds/` — Audio effects (~1.24 MB).
- `./blockman/engine/` — Core game engine scripts (~1.87 MB).

## Hotspots
1. `games.html` — Contains potential dead links or broken anchors if mini-game paths change.
2. `blockman.js` / core engine scripts — Complex viewport and mobile touch controls handling.
3. `bedwars.html` / shop UI — Dynamic item loading and audio triggers.

## Tickets
1. `[P1] games: broken anchor or APK path queries in landing pages → BlockWorldGO.html:download/BlockWorldGO.apk?v=22 → owner AI-3`
2. `[P2] gui: heavy asset volume in gui/ folder (21.59 MB) → blockman/gui/ → owner AI-5`
3. `[P2] docs: orphaned or stale report markdown files in blockman root → blockman/ai*-report.md → owner AI-7`

## Size snapshot
- Total repo size: ~45.74 MB (well under the 100 MB limit).
- Top folders: `gui/` (21.59 MB), `blockman-go-map-template/` (8.24 MB), `sky/` (4.15 MB), `textures/` (3.57 MB), `sounds/` (1.24 MB).
