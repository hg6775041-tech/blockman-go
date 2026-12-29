# AI-1 Scout — Repo Cartographer — Round 71

# Repo map
The repository is a web-based sandbox game engine (Blockman GO-style).
- `blockman/`: Core game logic, assets, and UI definitions.
- `blockman/*.html`: Entry points for game modes (bedwars, parkour, tnt-tag, etc.).
- `blockman/gui/`: UI JSON definitions and assets.
- `blockman/textures/`, `blockman/items/`, `blockman/sky/`, `blockman/sounds/`: Game assets.
- `agents/`: AI team management and automation scripts.

# Hotspots
- `blockman/gui/UI/`: Contains hundreds of JSON files defining UI; high risk of configuration errors or broken references.
- `blockman/index.html`: Main entry point and settings management; frequent target for configuration changes.
- `blockman/bedwars.html`: Complex game mode with many dependencies.

# Tickets
- [P1] Assets: Verify integrity of `blockman/textures/` and `blockman/sounds/` as many references appear to be legacy or missing → `blockman/ai2-repro-missing-assets.md` → owner AI-5
- [P1] UI: `blockman/gui/UI/` contains many unused or potentially broken JSON definitions → `blockman/gui/UI/` → owner AI-4
- [P0] Gameplay: Bedwars shop UI is reported as broken/non-functional → `blockman/ai2-repro-bedwars-shop.md` → owner AI-3
- [P2] Docs: `blockman/CHANGELOG.md` is outdated compared to recent AI-driven changes → `blockman/CHANGELOG.md` → owner AI-7

# Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/engine`: 2.1 MB
- `blockman/recipes`: 1.8 MB
- `blockman/sounds`: 1.5 MB
- `blockman/items`: 1.5 MB
- `blockman/bedwars`: 1.3 MB
- `blockman/lang`: 656 KB

## Checks
- `du -sh blockman/*`: Verified folder sizes.
- `ls -F blockman/*.html`: Confirmed entry points.
- `grep -r "http" blockman/`: Identified external references in `index.html` and `CHANGELOG.md`.

SAFE
