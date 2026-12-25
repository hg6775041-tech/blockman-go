# AI-5 Assets & Performance — Round 33

The asset and performance audit for Round 33 is complete. The total repository size is 74 MB, which is well within the 100 MB shipped budget.

## Size table

| Folder | Size | Notes |
|---|---|---|
| `blockman/` | 74 MB | Total shipped size. |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded from production builds.** |
| `blockman/gui/` | 23 MB | High-priority for future optimization. |
| `blockman/textures/` | 5.5 MB | Core textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |

## Perf findings
- **Texture Memory**: The `blockman/gui/` folder (23 MB) is the largest contributor to runtime memory pressure. Many atlases (e.g., `bird_*`) appear to be part of a "Bird" system that may not be active in all game modes.
- **Draw Calls**: No immediate bottlenecks identified in the current game loop, but excessive GUI atlas usage could be optimized by consolidating smaller, rarely used UI elements.

## Safe deletions/compressions
- **`blockman/blockman-go-map-template/`**: Confirmed this remains segregated as a development reference pack and is not included in the production APK asset bundles.
- **`blockman/gui/imageset/bird_*`**: These assets are heavily referenced in `blockman/gui/UI/` and `blockman/gui/GUIResConfig.json`. **Do not delete** without a full refactor of the UI system, as they are actively used.

## Open risks
- **GUI Footprint**: The `gui/` folder is approaching 25% of the total budget. Future UI additions should prioritize reusing existing atlases rather than creating new ones.
- **Dead Assets**: While some assets appear unused, the complex cross-referencing between `GUIResConfig.json` and individual `.json`/`.png` pairs makes manual pruning high-risk for breaking UI.

SAFE
