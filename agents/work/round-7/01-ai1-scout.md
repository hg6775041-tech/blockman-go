# AI-1 Scout — Repo Cartographer — Round 7

# Repo map

- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI definitions and assets (21.40 MB).
  - `textures/`: Game textures (3.57 MB).
  - `sounds/`: Audio assets (1.24 MB).
  - `bedwars/`, `parkour/`: Game-specific logic.
  - `engine/`: Core game engine (1.87 MB).
  - `models/`: 3D models (0.13 MB).

# Hotspots

- `blockman/gui/`: Largest folder, likely contains UI layout issues.
- `blockman/bedwars.html`: Complex game mode, frequent target for bug reports.
- `blockman/games.html`: Central navigation, prone to broken links if game files move.

# Tickets

- [P1] Assets: `blockman/gui/` is disproportionately large (21.40 MB) compared to other assets; audit for unused files → `blockman/gui/` → owner AI-5.
- [P2] Navigation: `blockman/games.html` links are hardcoded; ensure consistency with new game modes → `blockman/games.html` → owner AI-3.
- [P1] Dependencies: `three.min.js` is duplicated in multiple HTML files; consider a shared loader or common header → `blockman/*.html` → owner AI-3.

# Size snapshot (Top 5)

1. `blockman/gui`: 21.40 MB
2. `blockman/blockman-go-map-template`: 8.24 MB
3. `blockman/sky`: 4.15 MB
4. `blockman/textures`: 3.57 MB
5. `blockman/engine`: 1.87 MB

*Note: Total repo size is well within limits.*
