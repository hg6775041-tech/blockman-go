# AI-1 Scout — Repo Cartographer — Round 16

# Repo Map

- `blockman/`: Core game engine, assets, and modes.
  - `index.html`: Main sandbox entry point.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Minigame entry points.
  - `engine/`: Core logic (GLTFLoader, etc.).
  - `textures/`, `items/`, `sounds/`, `gui/`: Shared assets.
- `agents/`: AI team automation and state management.

# Hotspots

- `blockman/games.html`: Central hub for navigation; prone to broken links if game files are renamed.
- `blockman/gui/`: High-traffic asset folder; potential for UI overflow issues.
- `blockman/bedwars.html`: Complex game mode with many dependencies; frequent target for bug reports.

# Tickets

- [P1] Assets: `blockman/blockman-go-map-template` is 30MB, significantly larger than other folders; investigate if assets are redundant. → `blockman/blockman-go-map-template` → owner AI-5
- [P2] UI: `blockman/games.html` uses fixed-width containers; verify responsiveness on mobile (360x640). → `blockman/games.html` → owner AI-4
- [P1] Assets: Check for orphaned/unused assets in `textures/` and `sounds/` to reduce build size. → `blockman/` → owner AI-5

# Size Snapshot

1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB

SAFE
