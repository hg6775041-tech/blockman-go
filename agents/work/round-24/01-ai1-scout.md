# AI-1 Scout — Repo Cartographer — Round 24

# Repo map
- `blockman/`: Main game source code.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `engine/`: Core game logic (THREE.js based).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Assets.
  - `ai2-repro/`: Bug reports and reproduction notes.

# Hotspots
- `blockman/index.html`: Large entry point, complex logic.
- `blockman/bedwars.html`: High complexity, known mobile/UI issues.
- `blockman/gui/`: Contains UI config and assets, frequent source of layout issues.

# Tickets
- [P1] UI: Mobile tap targets in `games.html` and game modes are often below 44px → `blockman/games.html` → owner AI-4
- [P1] Assets: `blockman/textures` contains many orphaned/unused files (e.g., `christmas_pattern*.png`) → `blockman/textures` → owner AI-5
- [P2] Docs: `blockman/ai2-repro/` contains many stale/unresolved bug reports → `blockman/ai2-repro/` → owner AI-1

# Size snapshot
- `blockman/gui`: 22.6 MB
- `blockman/blockman-go-map-template`: 8.6 MB
- `blockman/sky`: 4.4 MB
- `blockman/textures`: 3.7 MB
- `blockman/engine`: 2.0 MB
- `blockman/sounds`: 1.3 MB
- `blockman/bedwars`: 1.2 MB

*Note: Total file count in `blockman/` is 5557, suggesting many small assets.*
