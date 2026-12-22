# AI-1 Scout — Repo Cartographer — Round 1

# AI-1 Scout — Round 1 (relayed by user, verified by Boss)

Scope: read-only map of `blockman/`. No game code changed.

## Repo map

- `blockman/index.html` — main Blockman GO-style sandbox (Three.js voxel world).
- `blockman/bedwars.html` — BedWars PvP mode; loads `bedwars/world.js` (APK/offline)
  or `bedwars/world.json` (HTTP).
- `blockman/bedwars/` — `core.js`, `world.json`, `CHANGELOG.md`,
  `CREDITS.md`, `DESIGN.md`. **No `world.js`.**
- `blockman/parkour.html` + `blockman/parkour/`
- `blockman/tnt-tag.html`
- `blockman/games.html` — game menu.
- Shared assets: `textures/` (877 files, 3.9 MB), `textures-bg/` (96 files,
  306 KB), `items/` (249 icons, 961 KB), `sky/` (4.2 MB), `sounds/` (1.3 MB),
  `models/` (142 KB), `fonts/` (64 KB), `recipes/` (263 KB), `settings/`
  (310 KB), `lang/` (644 KB), `hotbar/` (103 KB).
- `blockman/gui/` — 22 MB (imageset 15 MB + UI 6.7 MB). Not referenced by any
  page.
- `blockman/blockman-go-map-template/` — 21 MB Blockman GO data pack
  (reference only).
- `blockman/engine/` — 2.4 MB. `blockman/three.min.js` — 590 KB.
- `docs/blockman-go-plan.md` — audit and size budget.

## Size snapshot

- `blockman/` total: 59 MB.
- Without `blockman-go-map-template/`: 38 MB (inside the 100 MB budget).

## Hotspots

- `blockman/bedwars.html:1669` — offline/APK path loads `bedwars/world.js`,
  which does not exist.
- `blockman/games.html:52,63` — menu has only Parkour and BedWars.
- `blockman/gui/` — dead 22 MB inside the shipped folder.
- `blockman/blockman-go-map-template/` — 21 MB reference pack inside the
  shipped folder.
- `docs/blockman-go-plan.md:156` — stale note: "Git has no commits yet".

## Tickets

- [P0] BedWars offline/APK load fails: `bedwars/world.js` is missing
  (`blockman/bedwars.html:1669`) → owner AI-3 (fix) / AI-6 (verify).
- [P1] Game menu misses Sandbox and TNT Tag links (`blockman/games.html:52,63`)
  → owner AI-4.
- [P1] `gui/` (22 MB) is unused by any page (`blockman/gui/`) → owner AI-5
  (confirm then exclude from ship).
- [P1] `blockman/blockman-go-map-template/` (21 MB) sits inside the shipped
  folder → owner AI-5 (keep as reference, exclude from shipped build).
- [P2] `docs/blockman-go-plan.md:156` says "no commits yet" and has stale APK
  paths → owner AI-7.
