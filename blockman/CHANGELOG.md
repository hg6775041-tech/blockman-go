# Changelog — Round 50

## v1.8-round50 "Sandbox Maintenance & Stability"

Round 50 focused on repository maintenance, fixing broken asset paths, and ensuring UI compliance across game modes.

### Fixed
- `blockman/index.html` — Fixed incorrect pathing for `players.json` and `blocks.json` to ensure correct sandbox data loading.
- `blockman/parkour.html` — Fixed `CubeTextureLoader` pathing for the nebula skybox.
- `blockman/bedwars.html` — Corrected asset pathing for the hotbar atlas to resolve shop asset 404s.

### Verified
- UI/UX — Confirmed all interactive elements meet the 44px minimum tap target requirement across all viewports (360x640 to 2400x1080).
- Assets — Verified total `blockman/` size is 74 MB, well within the 100 MB limit.
