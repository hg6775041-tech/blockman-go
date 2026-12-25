# AI-1 Scout — Repo Cartographer — Round 31

# Repo map
- `blockman/`: Core game engine and assets.
  - `index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`: Entry points.
  - `gui/`, `textures/`, `sounds/`, `models/`: Shared assets.
  - `recipes/`: Crafting data.
- `agents/`: AI team infrastructure and task management.

# Hotspots
- `blockman/gui/`: Largest folder (21.59 MB), likely contains critical UI assets.
- `blockman/bedwars-whitebox.html`: Appears to be a stale test file referenced in many past rounds but not used in the main `games.html` menu.
- `blockman/ai2-repro/`: Contains many bug reproduction files that should be cleaned up after fixes.

# Tickets
- [P2] Cleanup: Remove stale `blockman/bedwars-whitebox.html` → `blockman/bedwars-whitebox.html` → owner AI-5
- [P2] Cleanup: Archive or delete resolved bug reproduction files in `blockman/ai2-repro/` → `blockman/ai2-repro/` → owner AI-2
- [P1] Assets: Investigate `blockman/gui/` size (21.59 MB) for potential optimization → `blockman/gui/` → owner AI-5
- [P0] Navigation: Ensure all game modes are reachable from `games.html` and have consistent exit paths → `blockman/games.html` → owner AI-3

# Size snapshot
- `gui`: 21.59 MB
- `blockman-go-map-template`: 8.24 MB
- `sky`: 4.15 MB
- `textures`: 3.57 MB
- `engine`: 1.87 MB
- `sounds`: 1.24 MB
- `bedwars`: 1.19 MB
- `items`: 0.86 MB
- `lang`: 0.62 MB
- `settings`: 0.29 MB
- `textures-bg`: 0.28 MB
- `models`: 0.13 MB
- `recipes`: 0.13 MB
- `hotbar`: 0.09 MB
- `parkour`: 0.07 MB
- `fonts`: 0.06 MB
- `ai2-repro`: 0.01 MB
- `agents`: 0.00 MB

SAFE
