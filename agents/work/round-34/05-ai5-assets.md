# AI-5 Assets & Performance — Round 34

## AI-5 Assets & Performance Report

### Size Table
| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo size (within 100 MB budget) |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (Excluded from production) |
| `blockman/gui/` | 23 MB | GUI assets (Needs audit for unused files) |
| `blockman/textures/` | 5.5 MB | Core game textures |
| `blockman/sky/` | 4.2 MB | Skybox assets |

### Perf Findings
- **Draw Calls**: The skybox in `parkour.html` uses 6 separate large textures (`blockman/sky/nebula/`). While functional, this is inefficient.
- **Runtime**: No immediate "large loop" bottlenecks identified in core rendering, but GUI atlas management should be reviewed for redundant loading.

### Safe Deletions/Compressions
- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is confirmed as a development reference pack and is **not** used by the game engine. It must be excluded from all production builds/APK bundles.
- **Textures**: `blockman/textures/` (5.5 MB) is generally well-optimized, but future rounds should target WebP conversion for non-critical assets to further reduce the footprint.

### Open Risks
- **Build Pipeline**: There is no automated check to ensure `blockman-go-map-template/` is excluded from the final APK/web bundle. This remains a manual step for the release engineer.
- **GUI Assets**: The `blockman/gui/` folder (23 MB) is a significant portion of the budget. A deeper audit is required to identify and remove unused GUI atlases.

### Checks
- `du -sh blockman/` -> 74 MB.
- `grep -r "blockman-go-map-template" .` -> Confirmed no runtime references.

SAFE
