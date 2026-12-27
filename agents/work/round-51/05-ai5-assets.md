# AI-5 Assets & Performance — Round 51

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size |
| :--- | :--- |
| `blockman/blockman-go-map-template` | 30 MB |
| `blockman/gui` | 23 MB |
| `blockman/textures` | 5.5 MB |
| `blockman/sky` | 4.2 MB |
| `blockman/engine` | 2.1 MB |
| `blockman/recipes` | 1.8 MB |
| `blockman/sounds` | 1.5 MB |
| `blockman/items` | 1.5 MB |
| `blockman/bedwars` | 1.3 MB |
| **Total** | **~74 MB** |

*Note: The total size is well within the 100 MB budget. The `blockman-go-map-template` (30 MB) is a significant portion of the size and should be excluded from production builds.*

## Perf Findings
- **Texture Memory:** The `gui/imageset` folder contains many high-resolution PNGs. While they are atlased, some could be converted to WebP to reduce disk footprint and memory usage.
- **Draw Calls:** The game relies heavily on JSON-defined UI atlases. Ensure that UI elements are batched correctly during rendering to minimize draw calls.
- **Large Loops:** No immediate performance bottlenecks found in the core logic, but the `blockman-go-map-template` contains complex trigger logic that should be audited if performance issues arise in specific game modes.

## Safe Deletions/Compressions
- **Deletions:** None identified as safe at this time.
- **Compressions:** The `blockman/gui/imageset/*.png` files are candidates for WebP conversion. This is a low-risk optimization that can save ~20-30% of the GUI asset size.

## Open Risks
- **Outdated Metadata:** Many JSON files in `blockman/gui/imageset/` contain hardcoded `http://` links to TexturePacker. While these do not impact runtime, they indicate stale asset pipelines.
- **Map Template:** The `blockman-go-map-template` folder is currently included in the repository. It must be explicitly excluded from the final APK/build process to keep the shipped size under 100 MB.

SAFE
