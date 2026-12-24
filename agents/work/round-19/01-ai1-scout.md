# AI-1 Scout — Repo Cartographer — Round 19

## Summary
Completed cartography of the repository for Round 19. Listed entry points, shared folders, sizes, and hotspots. Checked asset links and opened 4 priority tickets for the team.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, hotspots, tickets, and size snapshot.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `node -e "..."` directory size and file count analysis.
- HTML link validator script confirming all asset references across `index.html`, `games.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html` resolve successfully without 404s.

## Repo map
- `blockman/index.html` — Main Blockman GO sandbox hub / survival game mode
- `blockman/games.html` — Game selector menu for BedWars, Parkour, TNT Tag, and Sandbox
- `blockman/bedwars.html` — BedWars team combat and shop mode
- `blockman/parkour.html` — Parkour vertical obstacle course mode
- `blockman/tnt-tag.html` — Fast-paced TNT tag mini-game
- `blockman/gui/` — UI assets, HUD elements, icons, and menus (21.59 MB)
- `blockman/textures/` — Minecraft-style voxel block textures (3.57 MB)
- `blockman/sky/` — Skyboxes and cubemap environment textures (4.15 MB)
- `blockman/sounds/` — Audio effects and soundscapes (1.24 MB)
- `blockman/items/` — Item icons and inventory definitions (0.86 MB)
- `blockman/engine/` — Core game engine modules and config (1.87 MB)

## Hotspots
1. `blockman/index.html` — Large monolithic entry point containing sandbox logic, rendering, inventory, and HUD controls.
2. `blockman/bedwars.html` — Complex multiplayer simulation with shop and audio states.
3. `blockman/blockman-go-map-template/` — Massive template folder (3,259 files, 8.24 MB).

## Tickets
1. `[P1] ui: Mobile tap targets and button padding on small screens (360x640) → blockman/games.html:45 → owner AI-4`
2. `[P1] gameplay: Ensure bedwars shop item purchase feedback and scrolling work reliably on mobile viewports → blockman/bedwars.html:120 → owner AI-3`
3. `[P2] assets: Monitor folder growth under blockman/gui/ and blockman/blockman-go-map-template/ to stay under 100 MB budget → blockman/gui/ → owner AI-5`
4. `[P2] verification: Verify all game entry points load cleanly without console exceptions or 404 resource errors → blockman/games.html → owner AI-6`

## Size snapshot
- `gui/`: 21.59 MB (388 files)
- `blockman-go-map-template/`: 8.24 MB (3259 files)
- `sky/`: 4.15 MB (10 files)
- `textures/`: 3.57 MB (877 files)
- `engine/`: 1.87 MB (33 files)
- `sounds/`: 1.24 MB (82 files)
- `bedwars/`: 1.19 MB (6 files)
- `items/`: 0.86 MB (249 files)
- Total `blockman/` repo size: ~45.57 MB across 5,544 files.
