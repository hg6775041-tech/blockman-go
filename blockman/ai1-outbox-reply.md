# AI-1 Scout Report — Round 25

## Repo map
- `blockman/index.html` — Main Blockman GO Sandbox & Hub entry point (three.js sandbox, block placement, chat, inventory, portals).
- `blockman/games.html` — Game mode selection launcher hub linking to individual mini-games.
- `blockman/bedwars.html` — BedWars mini-game mode (shop, teams, beds, generators).
- `blockman/parkour.html` — Parkour mini-game mode (checkpoints, timers, jump platforming).
- `blockman/tnt-tag.html` — TNT Tag mini-game mode (hot-potato tag mechanics, countdown timer, explosion FX).
- `blockman/bedwars/` — BedWars core logic (`core.js`), world data (`world.js`, `world.json`), and documentation (`DESIGN.md`, `CREDITS.md`).
- `blockman/gui/` — Extensive GUI definitions (`UI/`), imagesets, controls, and layout JSONs.
- `blockman/textures/` — Minecraft-style block and entity textures.
- `blockman/sky/` — Cubemap skybox textures and environment assets.
- `blockman/sounds/` — Audio effects for gameplay, jumping, and UI interactions.
- `blockman/items/` — Item definitions and icons.
- `agents/` — AI team orchestration scripts, workflows, and task records (`BOSS-PLAN.md`).

## Hotspots
1. `blockman/bedwars/world.js` / `blockman/bedwars/world.json` (~577 KB each) — Large monolithic static data files that increase memory usage and load times.
2. `blockman/gui/UI/` — Contains hundreds of large JSON UI layout files (e.g. `Main.json` at 443 KB, `BedWarShop.json` at 111 KB) which can cause memory pressure on low-spec mobile viewports.
3. `blockman/index.html` (~194 KB) — Monolithic sandbox single-page application handling world rendering, touch controls, physics, and UI state.

## Tickets
- [P1] gui: Large monolithic JSON UI layout files in `blockman/gui/UI/` (e.g. Main.json 443 KB) lack lazy parsing or compression → `blockman/gui/UI/Main.json` → owner AI-5
- [P1] bedwars: Duplicate 577 KB world files (`world.js` and `world.json`) in bedwars module → `blockman/bedwars/world.json` → owner AI-5
- [P2] sandbox: Monolithic `blockman/index.html` file size (194 KB) makes targeted maintenance difficult → `blockman/index.html` → owner AI-3
- [P2] launcher: `blockman/games.html` needs modern mobile responsive design alignment with hub standards → `blockman/games.html` → owner AI-4

## Size snapshot
- `blockman/gui`: 21.59 MB
- `blockman/blockman-go-map-template`: 8.24 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `agents`: 2.81 MB
- `blockman/engine`: 1.87 MB
- `blockman/sounds`: 1.24 MB
- `blockman/bedwars`: 1.19 MB
- `blockman/items`: 0.86 MB

---
SAFE
