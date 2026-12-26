# AI-5 Assets & Performance — Round 43

The asset and performance audit for Round 43 is complete. The total repository size is 74 MB, which is well within the 100 MB budget. The `blockman/blockman-go-map-template/` (30 MB) remains excluded from production builds.

## Size table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo size. |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded from production builds.** |
| `blockman/gui/` | 23 MB | UI assets. |
| `blockman/textures/` | 5.5 MB | Core textures. |
| `blockman/sky/` | 4.2 MB | Skybox textures. |

## Perf findings

- **Texture Memory**: The `blockman/gui/imageset/` folder contains several large PNG files (e.g., `rune.png` 1.5MB, `gameloading.png` 1.3MB). These are loaded into memory at runtime.
- **Draw Calls**: The high number of individual UI imagesets suggests potential for batching optimization if draw calls become a bottleneck.
- **Large Loops**: No immediate large loops identified in the core game logic, but UI rendering should be monitored for per-frame allocations.

## Safe deletions/compressions

- **`blockman/blockman-go-map-template/`**: Confirmed this is a development/reference pack and is **not** referenced by any production game mode. It is safe to exclude from final production builds.
- **Texture Compression**: The `gui/imageset/*.png` files are candidates for WebP conversion to reduce disk footprint and potentially memory usage, provided the engine supports it.

## Open risks

- **Asset Bloat**: The `gui/` folder is the largest contributor to the shipped size. Future rounds should prioritize auditing unused UI elements within these imagesets.
- **Performance**: Runtime performance needs to be monitored on low-end devices, particularly regarding texture memory usage.

SAFE
