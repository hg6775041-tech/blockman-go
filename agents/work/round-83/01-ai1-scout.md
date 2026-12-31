# AI-1 Scout — Repo Cartographer — Round 83

# Repo map
- `blockman/`: Main game engine, assets, and game modes.
  - `index.html`: Sandbox entry point.
  - `bedwars.html`: BedWars game mode.
  - `parkour.html`: Parkour game mode.
  - `tnt-tag.html`: TNT Tag game mode.
  - `games.html`: Main menu.
  - `gui/`, `textures/`, `sky/`, `sounds/`: Shared assets.
- `agents/`: AI team coordination, state, and logs.

# Hotspots
- `blockman/gui/`: Large folder (21.59 MB), likely contains many UI assets that need optimization.
- `blockman/index.html`: Core engine file, complex logic.
- `blockman/bedwars/`: Game-specific logic (1.19 MB).

# Tickets
- [P1] Assets: `textures/` and other shared asset folders are missing from the root, but exist inside `blockman/`. This inconsistency might cause path issues. → `blockman/` → owner AI-5.
- [P2] Assets: `blockman/gui/imageset/` contains hardcoded `http` URLs to `texturepacker`. → `blockman/gui/imageset/` → owner AI-5.
- [P2] Docs: `games.html` links to `index.html` as "Sandbox Voxel World", but the file is named `index.html` (which is the main sandbox). Ensure naming is consistent. → `blockman/games.html` → owner AI-4.

# Size snapshot
- `blockman/`: 45.63 MB
- `agents/`: 8.24 MB

# Checks
- `python3 -c "import os; ..."`: Verified folder sizes.
- `grep -r "http" blockman/`: Found hardcoded URLs in `gui/imageset/`.
- `git log -n 5`: Verified recent commits.

SAFE
