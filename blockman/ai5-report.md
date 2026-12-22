# AI-5 Assets & Performance Report

## Size Table
| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 73 MB | Total shipped size. |
| `blockman/gui/` | 23 MB | Includes 16 MB of imagesets. |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (unused in production). |
| `blockman/textures/` | 5.5 MB | 877 PNG files. |

## Perf Findings
- **Texture Memory**: 877 PNG files in `blockman/textures/` are currently unoptimized. Converting to WebP could reduce this footprint by 30-50%.
- **Draw Calls**: High number of small UI images in `blockman/gui/imageset` suggests potential for further atlas consolidation to reduce draw calls.
- **Runtime**: No major loops identified, but asset loading is synchronous in some game modes, which may cause frame stutters on lower-end devices.

## Safe Deletions/Compressions
- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is not referenced by any production game mode. It is safe to move to a `dev-assets/` folder or delete if not needed for local development.
- **Textures**: Converting `blockman/textures/*.png` to WebP is recommended for future optimization.

## Open Risks
- The `blockman/gui/` folder is large (23 MB). If the game grows, this will be the first area to hit the 100 MB limit.
- No automated asset pipeline exists to compress textures during build.

---
SAFE
