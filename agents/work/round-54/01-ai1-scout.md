# AI-1 Scout — Repo Cartographer — Round 54

# Repo map
- `blockman/`: Core game engine, assets, and modes.
  - `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game modes.
  - `index.html`: Main entry point.
  - `gui/`: UI assets (23M).
  - `textures/`: Game textures (5.5M).
  - `sky/`: Skybox assets (4.2M).
  - `engine/`: Core logic (2.1M).

# Hotspots
- `blockman/index.html`: Central hub, prone to configuration issues.
- `blockman/gui/`: Heavily used, large footprint, likely source of mobile UI issues.
- `blockman/ai2-repro-*`: Excessive number of temporary repro files cluttering the directory.

# Tickets
- [P1] Cleanup: Remove or archive 20+ `ai2-repro-*` files in `blockman/` → `blockman/` → AI-5
- [P2] Assets: Verify if `blockman/blockman-go-map-template` (30M) is needed in production → `blockman/` → AI-5
- [P1] UI: `blockman/index.html` contains hardcoded Firebase URL placeholders; ensure these don't leak into production → `blockman/index.html` → AI-4
- [P2] Docs: `CHANGELOG.md` is split between root and `blockman/`; consolidate or clarify → `blockman/CHANGELOG.md` → AI-7

# Size snapshot
- `blockman/`: 74M
- `blockman/blockman-go-map-template`: 30M
- `blockman/gui`: 23M
- `blockman/textures`: 5.5M
- `blockman/sky`: 4.2M
