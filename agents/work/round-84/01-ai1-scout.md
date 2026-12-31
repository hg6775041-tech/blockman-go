# AI-1 Scout — Repo Cartographer — Round 84

The repository has been surveyed. The core game modes are functional, but there are broken references in the landing pages.

## Repo map
- `blockman/` — Game engine, assets, and entry points.
- `agents/` — AI team infrastructure and state.
- `Root` — Landing pages and documentation.

## Hotspots
- `blockman/index.html` (Core game)
- `blockman/bedwars.html` (Complex game mode)
- `BlockWorldGO.html` (Landing page with broken links)

## Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/engine`: 2.1 MB

## Tickets
- [P1] Assets: Broken APK download links in landing pages → `BlockWorldGO.html:15` → owner AI-5
- [P2] Assets: Unused/orphaned download folder → `blockman/download/` → owner AI-5
- [P2] UI: Mobile viewport overflow in TNT Tag → `blockman/tnt-tag.html` → owner AI-4

## Checks
- `ls -R blockman` (Verified structure)
- `du -sh blockman/*` (Verified sizes)
- `node blockman/ai1-check-all-links.js` (Identified broken APK links)

SAFE
