# AI-5 Assets & Performance — Round 8

The asset and performance audit for Round 8 is complete. The total size of the `blockman/` directory is 73 MB, which is within the 100 MB limit.

### Size table
| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack, unused in production. |
| `blockman/gui/` | 23 MB | Contains large imageset files (e.g., `gameloading.png` 1.3 MB). |
| `blockman/textures/` | 5.5 MB | 877 small PNG files. |
| **Total** | **73 MB** | **Within 100 MB budget.** |

### Perf findings
- **Large Assets**: `blockman/gui/imageset/gameloading.png` (1.3 MB) is a significant single-file asset. While used in `LoadingPage.json`, it could be compressed or converted to WebP to reduce memory footprint during initial load.
- **Texture Count**: 877 textures in `blockman/textures/` is high. While individual files are small, this can lead to high draw calls if not batched correctly.

### Safe deletions/compressions
- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is not referenced by any production game mode (`index.html`, `bedwars.html`, etc.). It is safe to move out of the shipped build to a `dev-assets/` folder.
- **Compression**: The 87 PNG files in `blockman/gui/imageset/` are candidates for WebP conversion, which could save ~20-30% of the 23 MB GUI folder size.

### Open risks
- The game relies on a large number of small texture files. If the engine does not implement efficient texture atlasing, this will cause performance issues on lower-end mobile devices.
- The "404" placeholders in UI JSON files (identified by AI-2/AI-4) should be cleaned up to avoid confusion, even if they are not currently causing runtime crashes.

**Status:** SAFE
