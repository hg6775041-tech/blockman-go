# AI-1 Scout — Repo Cartographer — Round 21

# Repo Map

The repository is a sandbox game engine and set of game modes.

- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `gui/`: UI assets and layouts.
  - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
- `agents/`: AI team infrastructure and workflow.

# Hotspots

- `blockman/games.html`: Central navigation hub; prone to broken links if game modes are renamed.
- `blockman/index.html`: Main entry point; contains complex inline JS and UI logic.
- `blockman/bedwars.html`: Large, feature-rich game mode; high risk of asset/UI regressions.

# Tickets

- [P1] UI: `games.html` navigation links should be verified for consistency across all game modes → `blockman/games.html` → AI-4
- [P2] Assets: `blockman/fonts/` usage is inconsistent (relative vs absolute paths) → `blockman/index.html` → AI-5
- [P2] Cleanup: Remove orphaned `blockman/ai2-repro-*` files after bugs are resolved → `blockman/` → AI-1

# Size Snapshot

| Folder | Size |
| :--- | :--- |
| `blockman/blockman-go-map-template` | 30 MB |
| `blockman/gui` | 23 MB |
| `blockman/textures` | 5.5 MB |
| `blockman/sky` | 4.2 MB |
| `blockman/engine` | 2.1 MB |
| `blockman/recipes` | 1.8 MB |
| `blockman/sounds` | 1.5 MB |
| `blockman/items` | 1.5 MB |

SAFE
