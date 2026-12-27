# AI-1 Scout Report — Round 48

## Repo map
- `blockman/index.html` — Main landing / hub & server browser for Blockman GO modes.
- `blockman/games.html` — Game mode catalog & launcher.
- `blockman/bedwars.html` — BedWars multiplayer/AI battle mode with shop & combat.
- `blockman/parkour.html` — 3D Parkour vertical platformer mode.
- `blockman/tnt-tag.html` — TNT Tag mini-game with timer, sprinting, and elimination.
- `blockman/textures/`, `blockman/items/`, `blockman/sky/`, `blockman/sounds/`, `blockman/gui/` — Asset directories containing textures, UI graphics, skyboxes, audio clips, and HUD overlays.

## Hotspots
- `blockman/gui/` (21.59 MB) — Largest asset container; high chance of oversized PNGs or duplicate textures.
- `blockman/bedwars.html` — Complex shop, inventory, and audio sync logic which can throw runtime 404s or audio context warnings.
- `blockman/tnt-tag.html` — Camera/controls and touch layout on small mobile screens.

## Tickets
1. `[P1] gui: High GUI asset payload totaling ~21.6MB needing texture audit/compression → blockman/gui/ → owner AI-5`
2. `[P1] bedwars: Potential audio/shop asset referencing or initialization issues on mobile load → blockman/bedwars.html → owner AI-2`
3. `[P2] mobile: Ensure touch D-pad and action buttons meet minimum 44px tap target requirements across all game modes → blockman/*.html → owner AI-4`
4. `[P2] docs: Clean up stale orphaned repro markdown files in root/blockman folder → blockman/ai2-repro-*.md → owner AI-7`

## Size snapshot
- `blockman/gui`: 21.59 MB
- `blockman/sky`: 4.15 MB
- `blockman/textures`: 3.57 MB
- `blockman/sounds`: 1.24 MB
- `blockman/items`: 0.86 MB
- `blockman/models`: 0.13 MB
- Total `blockman/`: 45.60 MB (well under the 100 MB limit).
