# AI-1 Scout — Repo Cartographer — Round 22

## Repo map
- `blockman/`: Core game engine and modes.
  - `index.html`: Sandbox entry point.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game mode implementations.
  - `games.html`: Main game selection menu.
  - `gui/`, `textures/`, `sky/`, `sounds/`: Shared assets.
  - `engine/`: Core logic (GLTFLoader, etc.).

## Hotspots
- `blockman/gui/`: Largest folder (23MB), likely contains UI assets causing mobile overflow/tap target issues.
- `blockman/games.html`: Central navigation hub; broken links here impact the entire game flow.
- `blockman/ai2-repro/`: Contains a high volume of identified bugs (missing assets, 404s, UI issues) that need systematic resolution.

## Tickets
- [P0] Assets: Multiple 404 errors for textures and JSON files → `blockman/ai2-repro/missing-assets.md` → owner AI-5
- [P1] UI: Mobile overflow and small tap targets in game menus → `blockman/ai2-repro/mobile-tap-targets.md` → owner AI-4
- [P2] Navigation: Inconsistent back-button behavior (some use `games.html`, some `index.html`) → `blockman/tnt-tag.html` → owner AI-3

## Size snapshot
1. `blockman/gui/` (23 MB)
2. `blockman/textures/` (5.5 MB)
3. `blockman/sky/` (4.2 MB)
4. `blockman/engine/` (2.1 MB)
5. `blockman/sounds/` (1.5 MB)
6. `blockman/items/` (1.5 MB)
