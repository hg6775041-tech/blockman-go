# AI-1 Scout — Repo Cartographer — Round 64

# Repo map
- `blockman/`: Main game directory.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
  - `engine/`: Core logic and settings.
- `agents/`: AI team coordination and task management.

# Hotspots
- `blockman/index.html`: Central entry point, likely to break if navigation or settings change.
- `blockman/GLTFLoader.js`: Complex dependency, prone to versioning/compatibility issues.
- `blockman/gui/`: Large folder (23MB), high risk of asset bloat and UI overflow.
- `blockman/blockman-go-map-template/`: Large folder (30MB), contains many external URLs and legacy paths.

# Tickets
- [P0] Assets: Many `json` files in `gui/imageset/` contain hardcoded `http` links to `texturepacker` → `blockman/gui/imageset/*.json` → AI-5
- [P1] Assets: `blockman-go-map-template/modelRes.json` contains dead/external `http` URLs → `blockman/blockman-go-map-template/modelRes.json` → AI-5
- [P2] Docs: `blockman/bedwars/CREDITS.md` contains external `mediafire` links which may be stale → `blockman/bedwars/CREDITS.md` → AI-7
- [P2] Assets: `blockman/engine/Media/Setting/words.txt` contains many external `http` links, some likely dead/suspicious → `blockman/engine/Media/Setting/words.txt` → AI-5

# Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB
