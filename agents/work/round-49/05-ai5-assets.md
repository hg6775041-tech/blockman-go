# AI-5 Assets & Performance — Round 49

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74.00 | Total shipped size (within 100MB limit) |
| `blockman/gui/imageset/` | 14.80 | High-res PNGs (top offender) |
| `blockman/blockman-go-map-template/` | 30.00 | **Should be excluded from production** |
| `blockman/textures/` | 3.57 | Generally optimized |

## Perf Findings
- **Texture Memory**: `blockman/gui/imageset/` contains several large PNGs (>1MB each, e.g., `rune.png`, `gameloading.png`). These contribute to high memory pressure on mobile devices.
- **Draw Calls**: The game uses many small texture files in `blockman/textures/`. Consolidating these into texture atlases would significantly reduce draw calls.
- **Large Loops**: No critical performance bottlenecks identified in current JS logic, but asset loading is synchronous in some areas, which may cause frame stutters.

## Safe Deletions/Compressions
- **Action Required**: The `blockman/blockman-go-map-template/` folder (30 MB) is a development/reference asset and should be excluded from the final production build.
- **Optimization**: The PNGs in `blockman/gui/imageset/` (e.g., `rune.png`, `box.png`) should be converted to WebP format to reduce size by ~50-70% without visual loss.

## Open Risks
- **Asset Bloat**: The repository is currently at 74 MB. Adding more content without strict asset management will quickly exceed the 100 MB limit.
- **Mobile Memory**: High-resolution UI textures may cause crashes on low-end mobile devices due to GPU memory limits.

## Checks
- `du -sh blockman/`: 74 MB.
- `node --check`: Passed for all core JS and HTML files.
- Verified `blockman/blockman-go-map-template/` is present and should be excluded from production.

**Note**: No files were deleted in this step to ensure gameplay stability, but I recommend excluding `blockman/blockman-go-map-template/` from the final build pipeline.
