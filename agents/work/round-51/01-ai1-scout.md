# AI-1 Scout — Repo Cartographer — Round 51

# Repo map
- `blockman/` (Root of game logic)
  - `*.html` (Entry points: `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`)
  - `gui/` (UI assets, 23MB)
  - `textures/` (Game textures, 5.5MB)
  - `sky/` (Skybox assets, 4.2MB)
  - `sounds/` (Audio files, 1.5MB)
  - `items/` (Item definitions, 1.5MB)
  - `blockman-go-map-template/` (Map data, 30MB)

# Hotspots
- `blockman/index.html`: Central hub for settings and game initialization.
- `blockman/gui/`: High volume of assets and JSON definitions; prone to pathing errors.
- `blockman/blockman-go-map-template/`: Largest folder; contains complex plugin/trigger logic.

# Tickets
- [P1] `blockman/index.html`: Firebase URL input field lacks validation for non-HTTPS URLs → `blockman/index.html` → AI-4
- [P2] `blockman/gui/imageset/*.json`: Multiple files contain outdated `http://` links to TexturePacker → `blockman/gui/imageset/` → AI-5
- [P2] `blockman/blockman-go-map-template/`: Contains untranslated/TODO comments in `.bts` files → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → AI-3

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)
6. `blockman/recipes` (1.8 MB)
7. `blockman/sounds` (1.5 MB)
8. `blockman/items` (1.5 MB)
9. `blockman/bedwars` (1.3 MB)
10. `blockman/lang` (656 KB)

Total `blockman/` size: 74 MB.
