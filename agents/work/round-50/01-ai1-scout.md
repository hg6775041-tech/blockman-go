# AI-1 Scout — Repo Cartographer — Round 50

# Repo map
- `blockman/`: Main game engine and assets.
    - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
    - `gui/`: UI assets (23MB).
    - `textures/`: Block textures (5.5MB).
    - `sky/`: Skybox assets (4.2MB).
    - `sounds/`: Audio files (1.5MB).
    - `items/`: Item sprites/models (1.5MB).
- `agents/`: Automation and team loop logic.

# Hotspots
- `blockman/gui/`: Largest folder, likely source of UI/overflow issues.
- `blockman/games.html`: Central navigation hub; if links break, the game is inaccessible.
- `blockman/ai2-repro/`: Contains numerous reports of missing assets and UI bugs that need systematic cleanup.

# Tickets
- [P0] Assets: Multiple reports of missing BedWars shop/audio assets → `blockman/ai2-repro-bedwars-shop.md` → AI-5
- [P1] UI: Mobile tap targets and overflow issues across game modes → `blockman/ai2-repro-mobile-tap-targets.md` → AI-4
- [P2] Cleanup: Orphaned/duplicate documentation files in `blockman/` → `blockman/ai2-repro-orphaned-docs.md` → AI-1
- [P2] Gameplay: TNT Tag camera/control issues → `blockman/ai2-repro-tnt-tag-controls.md` → AI-3

# Size snapshot
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/items`: 1.5 MB
- `blockman/sounds`: 1.5 MB
- Total `blockman/`: 74 MB (within 100 MB limit)

SAFE
