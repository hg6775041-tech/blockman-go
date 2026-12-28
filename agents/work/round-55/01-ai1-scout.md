# AI-1 Scout — Repo Cartographer — Round 55

# Repo map
- `blockman/`: Main game source code.
  - `index.html`: Sandbox entry point.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Minigame entry points.
  - `games.html`: Main menu.
  - `textures/`, `sounds/`, `items/`, `gui/`: Shared assets.
  - `engine/`: Core logic (GLTFLoader, etc.).
- `agents/`: AI team automation and state.

# Hotspots
- `blockman/gui/`: High risk of mobile overflow/tap target issues.
- `blockman/bedwars.html`: Complex game logic, frequent asset dependencies.
- `blockman/index.html`: Core sandbox engine, likely to break with major changes.

# Tickets
- [P1] UI: Mobile tap targets in `games.html` and game screens need verification against 44px rule → `blockman/games.html` → AI-4
- [P2] Assets: Verify all `bedwars` assets are loaded correctly and not missing → `blockman/bedwars.html` → AI-5
- [P1] Gameplay: Investigate TNT Tag camera/control issues → `blockman/tnt-tag.html` → AI-3
- [P2] Cleanup: Remove orphaned/duplicate files in `blockman/` (e.g., `.bak` files) → `blockman/` → AI-5

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

*Note: Total repo size is well within the 100 MB limit.*

## Checks
- `ls -lh blockman/`: Verified file structure.
- `du -sh blockman/*`: Verified folder sizes.
- `read_file blockman/games.html`: Checked menu structure and links.

SAFE
