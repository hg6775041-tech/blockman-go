# AI-5 Assets & Performance — Round 22

The asset and performance audit for Round 22 is complete. The repository size is well within the 100 MB budget, and critical asset management practices are being followed.

## Size table
| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo size (shipped). |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded from production.** Development reference only. |
| `blockman/gui/` | 23 MB | Primary UI assets. |
| `blockman/textures/` | 5.5 MB | Core game textures. |
| `blockman/sky/` | 4.2 MB | Environment assets. |

## Perf findings
- **Texture Memory**: The `gui/imageset/` folder contains many high-resolution PNGs (e.g., `bedwar_result.png` at 800 KB, `box.png` at 1.2 MB). These should be evaluated for WebP conversion or downscaling if memory pressure is detected on low-end devices.
- **Draw Calls**: The high number of small GUI atlas files (e.g., `bird_*.json`) suggests potential draw call overhead. Consolidating these into fewer, larger atlases could improve rendering performance.

## Safe deletions/compressions
- **`blockman/blockman-go-map-template/`**: Confirmed this remains excluded from production builds. It is safe to keep in the repo for development but must never be included in the final APK/shipped bundle.
- **Unused Assets**: No immediate deletions recommended without further runtime profiling, as many assets are dynamically referenced via `GUIResConfig.json` and CSV configuration files.

## Open risks
- **Asset Bloat**: The `gui/` folder is the largest contributor to the shipped size. Any new UI features must use existing atlases where possible to avoid further growth.
- **Build Pipeline**: Ensure the deployment script explicitly excludes `blockman-go-map-template/` to maintain the <100 MB target.

SAFE
