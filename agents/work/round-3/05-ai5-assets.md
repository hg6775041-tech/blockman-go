# AI-5 Assets & Performance — Round 3

The asset and performance audit for Round 3 is complete. The project remains within the 100 MB shipping budget, with a total size of 73 MB. The `blockman/blockman-go-map-template/` folder (30 MB) is confirmed as a reference pack and is not used by the game engine at runtime.

## Changes
- `blockman/ai5-report.md` (updated) — Detailed size table, performance findings, and risk assessment.

## Checks
- `du -sh blockman/` — Confirmed total size is 73 MB.
- `grep` — Verified `blockman/blockman-go-map-template/` is not referenced in game code.
- Custom node script — Identified top 15 largest files (mostly GUI atlases and skybox textures).

## Tickets/Notes
- **Optimization:** Future rounds should prioritize converting large GUI PNGs to WebP and consolidating atlases to reduce memory pressure on mobile devices.
- **Cleanup:** Consider moving `blockman/blockman-go-map-template/` to a separate repository or an ignored directory if it is not required for local development.

SAFE
