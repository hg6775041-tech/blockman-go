# Repo map — Round 57

## Repo Map (Directories & Purpose)
- `blockman/` — Root for the Blockman GO sandbox web client and game modes.
  - `blockman/index.html` (0.19 MB) — Main sandbox / open-world builder mode.
  - `blockman/bedwars.html` (0.11 MB) & `blockman/bedwars/` (1.19 MB) — BedWars tactical battle mode.
  - `blockman/parkour.html` (0.10 MB) & `blockman/parkour/` (0.07 MB) — Parkour challenge mode.
  - `blockman/tnt-tag.html` (0.03 MB) — TNT Tag multiplayer/arcade minigame.
  - `blockman/games.html` (0.01 MB) — Hub landing page linking all 4 game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
  - `blockman/gui/` (21.59 MB) — UI textures, icons, buttons, menus.
  - `blockman/sky/` (4.15 MB) — Skyboxes and environment textures.
  - `blockman/textures/` (3.57 MB) — Block and item texture atlases.
  - `blockman/items/` (0.86 MB) — Item definitions and models.
  - `blockman/sounds/` (1.24 MB) — Sound effects for audio feedback.
  - `blockman/engine/` (1.87 MB) — Core engine helpers.

## Hotspots
1. `blockman/gui/` — Largest folder (21.59 MB), frequent source of UI scale/overflow issues on mobile viewports (360x640).
2. `blockman/bedwars.html` / `blockman/bedwars/` — Complex shop and audio logic which can encounter missing assets or audio context triggers.
3. `blockman/index.html` — Main sandbox monolith handling world generation, inventory, and player controls.

## Tickets
1. `[P1] gui: potential mobile layout overflow and tap-target sizing on compact screens (360x640) → blockman/gui/ → owner AI-4`
2. `[P1] bedwars: ensure all shop assets and audio effects load reliably without 404s → blockman/bedwars.html → owner AI-2`
3. `[P2] engine: clean up orphaned test/repro reports in blockman root from previous rounds → blockman/ai2-repro-* → owner AI-5`
4. `[P2] docs: maintain synchronized changelog and release notes → blockman/CHANGELOG.md → owner AI-7`

## Size Snapshot (Top Folders by MB)
- `gui/`: 21.59 MB
- `blockman-go-map-template/`: 8.24 MB
- `sky/`: 4.15 MB
- `textures/`: 3.57 MB
- `engine/`: 1.87 MB
- `sounds/`: 1.24 MB
- `bedwars/`: 1.19 MB
- `items/`: 0.86 MB
- `lang/`: 0.62 MB
- `settings/`: 0.29 MB
- `textures-bg/`: 0.28 MB
- `recipes/`: 0.13 MB
- `models/`: 0.13 MB
- `parkour/`: 0.07 MB
- `fonts/`: 0.06 MB
