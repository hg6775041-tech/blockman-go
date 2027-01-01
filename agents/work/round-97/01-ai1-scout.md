# AI-1 Scout — Repo Cartographer — Round 97

# Repo map
- `blockman/`: Core game logic, assets, and entry points.
- `agents/`: AI team coordination, loop scripts, and task management.
- `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.

# Hotspots
- `blockman/index.html`: Main entry point, contains critical settings logic.
- `blockman/ai2-repro-*`: Numerous reproduction files suggest unstable areas in UI/assets.
- `agents/loop.mjs`: Central orchestration; changes here affect the whole team.

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

# Tickets
- [P0] UI: Fix mobile tap targets (<44px) and overflow issues → `blockman/ai2-repro-mobile-tap-targets.md` → AI-4
- [P0] Assets: Investigate missing assets reported in repro files → `blockman/ai2-repro-missing-assets.md` → AI-5
- [P1] Gameplay: Fix TNT camera/controls issues → `blockman/ai2-repro-tnt-camera.md` → AI-3
- [P1] Assets: Resolve orphaned documentation files → `blockman/ai2-repro-orphaned-docs.md` → AI-5
- [P2] UI: Fix Bedwars shop scroll/audio issues → `blockman/ai2-repro-bedwars-shop-scroll.md` → AI-4

# Checks
- `du -sh blockman/*`: Verified folder sizes.
- `ls -F blockman/`: Verified entry points.
- `grep -r "http" blockman/`: Checked for external links (found Firebase URL in `index.html`).

SAFE
