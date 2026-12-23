# AI-1 Scout — Repo Cartographer — Round 14

# Repo map
- `blockman/`: Core game engine and assets.
  - `games.html`: Main menu entry point.
  - `index.html`: Sandbox mode.
  - `bedwars.html`: BedWars mode.
  - `parkour.html`: Parkour mode.
  - `tnt-tag.html`: TNT Tag mode.
  - `gui/`, `textures/`, `items/`: Shared assets.
- `agents/`: AI team automation and state.

# Hotspots
- `blockman/games.html`: Central navigation hub; high risk if broken.
- `blockman/gui/`: Contains UI assets and configs; frequent source of layout issues.
- `blockman/bedwars.html`: Complex game mode with multiple dependencies.

# Tickets
- [P1] Assets: `blockman/items/` contains 248 items, but many might be unused or missing from `manifest.js` → `blockman/items/manifest.js` → AI-5
- [P2] UI: `blockman/games.html` needs responsive check for mobile tap targets (44px rule) → `blockman/games.html` → AI-4
- [P2] Cleanup: `blockman/gui/` contains orphaned `ai*-report.md` files from previous rounds → `blockman/gui/` → AI-1

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

*Note: Total repo size is well within the 100 MB limit.*

# Checks
- `ls -R blockman | grep -E '\.html$|\.js$|\.json$|\.css$' | wc -l` → 3753 files found.
- `du -sh blockman/* | sort -h | tail -n 10` → Confirmed folder sizes.
- `grep -r "href" blockman/*.html` → Verified navigation links.

SAFE
