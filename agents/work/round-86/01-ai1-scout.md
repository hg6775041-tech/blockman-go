# AI-1 Scout — Repo Cartographer — Round 86

# Repo Map

The repository is structured with game entry points in `blockman/` and shared assets in subfolders.

- `blockman/`:
  - `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game entry points.
  - `gui/`: UI assets (23MB).
  - `blockman-go-map-template/`: Map data (30MB).
  - `textures/`, `sky/`, `items/`, `sounds/`: Core game assets.
  - `engine/`: Game engine logic.
  - `ai*-*.js/md`: AI agent artifacts (cluttering the root of `blockman/`).

# Hotspots

- `blockman/`: Contains too many AI-generated artifacts (reports, logs, scripts) which makes it hard to navigate the actual game code.
- `blockman/gui/`: Largest asset folder, likely to contain UI issues.
- `blockman/blockman-go-map-template/`: Large folder, potential for performance issues.

# Tickets

- [P1] Cleanup: Move AI-generated files out of `blockman/` to `agents/work/` or a dedicated `archive/` folder to reduce clutter. → `blockman/` → owner AI-1
- [P2] Assets: Investigate `blockman/blockman-go-map-template/` for unnecessary files to reduce repo size. → `blockman/blockman-go-map-template/` → owner AI-5
- [P0] Gameplay: Verify if `TODO` items in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` are blocking core features. → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → owner AI-3

# Size Snapshot

1. `blockman/blockman-go-map-template/` (30 MB)
2. `blockman/gui/` (23 MB)
3. `blockman/sky/` (4.2 MB)
4. `blockman/engine/` (2.1 MB)
5. `blockman/recipes/` (1.8 MB)

*Total size of `blockman/` is well within the 100 MB limit.*
