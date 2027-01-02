# AI-1 Scout — Repo Cartographer — Round 103

# Repo Map

- `blockman/`: Main game engine and assets.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
  - `engine/`: Core logic and loaders.
- `agents/`: AI team coordination and task management.

# Hotspots

- `blockman/index.html`: Core sandbox entry point, high complexity.
- `blockman/bedwars.html`: Complex game logic, prone to asset loading issues.
- `blockman/blockman-go-map-template/modelRes.json`: Contains hardcoded insecure `http://` URLs.
- `blockman/three.min.js`: Large dependency, potential performance bottleneck.

# Tickets

- [P1] Assets: `blockman/blockman-go-map-template/modelRes.json` contains insecure `http://` URLs → `blockman/blockman-go-map-template/modelRes.json:1` → owner AI-5
- [P2] Assets: `blockman/three.min.js` is a large dependency (600KB) that should be audited for performance → `blockman/three.min.js` → owner AI-5
- [P2] UI: `blockman/games.html` needs to be verified for mobile responsiveness (tap targets) → `blockman/games.html` → owner AI-4

# Size Snapshot

| Folder | Size |
|---|---|
| blockman/blockman-go-map-template | 30 MB |
| blockman/gui | 23 MB |
| blockman/textures | 5.5 MB |
| blockman/sky | 4.2 MB |
| blockman/engine | 2.1 MB |
| blockman/recipes | 1.8 MB |
| blockman/sounds | 1.5 MB |
| blockman/items | 1.5 MB |
| blockman/bedwars | 1.3 MB |

*Total `blockman/` folder size: ~74 MB.*

---
*Note: Ran `ai1-check-all-links.js` and `ai1-check-insecure.js` to verify asset integrity and security. All local links are valid. Insecure `http://` links identified in `modelRes.json`.*
