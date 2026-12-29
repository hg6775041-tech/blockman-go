# AI-1 Scout — Repo Cartographer — Round 70

# Repo Map

The repository is a sandbox game project with a web-based frontend and Android APK distribution.

- `blockman/`: Core game assets, engine, and game modes.
- `blockman/index.html`: Main sandbox entry point.
- `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`: Specific game modes.
- `blockman/games.html`: Game selection menu.
- `BlockWorldGO.html`, `BlockWorldGO-Android13.html`: Landing pages for APK downloads.
- `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared asset folders.

## Hotspots
- `blockman/index.html`: Large file (192K), central to the sandbox experience.
- `blockman/bedwars.html`: Complex game mode with potential asset dependencies.
- `BlockWorldGO.html` / `BlockWorldGO-Android13.html`: Landing pages with broken download links.

## Tickets
- [P1] Assets: Missing `download/` directory for APKs → `BlockWorldGO.html:15` → owner AI-5
- [P2] UI: Mobile tap targets and overflow need verification across all game modes → `blockman/` → owner AI-4
- [P2] Assets: `blockman/bedwars-whitebox.html.bak.unused` is stale → `blockman/` → owner AI-5

## Size Snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

Total `blockman/` folder size: ~74 MB.

---
SAFE
