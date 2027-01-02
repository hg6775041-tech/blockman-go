# AI-1 Scout — Repo Cartographer — Round 101

# AI-1 Scout Report — Round 101

## Summary
Completed repository mapping, asset size analysis, link/reference check, and generated tickets for the team as AI-1 Scout.

## Changes
- Created `blockman/ai1-outbox-reply.md` with repo map, hotspot analysis, tickets, and size snapshot.

## Checks
- `node --version`: v20.20.2
- `git status --short` checked.
- Link check script run successfully (`ai1-check-all-links.js`).
- Folder sizes measured via `du -sh blockman/*`.

## Repo Map
- `blockman/index.html` — Main landing / launcher.
- `blockman/games.html` — Game mode hub.
- `blockman/bedwars.html` — BedWars minigame.
- `blockman/parkour.html` — Parkour minigame.
- `blockman/tnt-tag.html` — TNT Tag minigame.
- `blockman/textures/`, `gui/`, `items/`, `sky/`, `sounds/`, `engine/`, `blockman-go-map-template/` — Asset & engine subdirectories.

## Hotspots
1. `blockman/gui/` (~23M) and `blockman/blockman-go-map-template/` (~30M).
2. `BlockWorldGO.html` / `BlockWorldGO-Android13.html` query parameter links (`download/BlockWorldGO.apk?v=22`).

## Tickets
1. [P1] games: Missing or outdated APK download links in landing pages → `BlockWorldGO.html:45` → owner AI-3
2. [P2] gui: Heavy asset folder size in `blockman/gui` approaching optimization limits → `blockman/gui/` → owner AI-5
3. [P1] bedwars: Check for unhandled audio/shop UI assets in BedWars mode → `blockman/bedwars.html` → owner AI-3
4. [P2] mobile: Ensure tap targets on mobile viewports meet 44px minimum → `blockman/games.html` → owner AI-4

## Size Snapshot
1. `blockman/blockman-go-map-template` (~30M)
2. `blockman/gui` (~23M)
3. `blockman/textures` (~5.5M)
4. `blockman/sky` (~4.2M)
5. `blockman/engine` (~2.1M)
