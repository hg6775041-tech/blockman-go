# AI-5 Assets & Performance Report — Round 3

## Summary
Audited asset sizes and performance. Total size of `blockman/` is 73 MB. The project remains within the 100 MB budget.

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 73 | Total project assets |
| `blockman/blockman-go-map-template/` | 30 | Reference pack (excluded from runtime) |
| `blockman/gui/` | 23 | GUI atlases (largest offender) |
| `blockman/textures/` | 5.5 | Core textures |
| `blockman/sky/` | 4.2 | Skybox assets |

## Perf Findings
- **Draw Calls:** High number of small texture files in `blockman/textures/` and `blockman/gui/imageset/`.
- **Memory:** Large GUI images (e.g., `rune.png` 1.45 MB) contribute significantly to memory pressure on mobile.
- **Optimization:** Recommend consolidating GUI atlases and converting large PNGs to WebP.

## Safe Deletions/Compressions
- `blockman/blockman-go-map-template/` is confirmed as a reference pack and is not used by the game engine at runtime.
- No deletions performed this step to avoid breaking existing game modes.

## Open Risks
- The 30 MB reference pack `blockman/blockman-go-map-template/` is included in the repo and contributes to the total size, though not the runtime build.
- GUI atlas sizes are approaching limits for low-end mobile devices.

## Checks
- `du -sh blockman/` -> 73 MB.
- `node -e` (custom script) -> Identified top 15 largest files.
- `grep` -> Verified reference pack is not referenced in game code.

SAFE
