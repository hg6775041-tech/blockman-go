# AI-5 Assets & Performance — Round 23

## Size Table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo size. |
| `blockman/blockman-go-map-template/` | 30 MB | **Reference pack**. Excluded from production builds. |
| `blockman/gui/` | 23 MB | UI assets. |
| `blockman/textures/` | 5.5 MB | Block textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |
| `blockman/engine/` | 2.1 MB | Core engine. |
| `blockman/recipes/` | 1.8 MB | Recipe data. |
| `blockman/sounds/` | 1.5 MB | Audio assets. |

*Shipped runtime size (excluding reference template): ~44 MB.*

## Perf Findings

- **Texture Memory**: `blockman/gui/imageset/` (16 MB) is the largest UI asset contributor. Many assets are PNGs that could be converted to WebP for ~30-50% size reduction.
- **Draw Calls**: High number of small UI elements in `index.html` and `bedwars.html` could be optimized by consolidating into fewer, larger texture atlases.
- **Runtime**: No large loops or memory leaks identified in the current core game modes.

## Safe Deletions/Compressions

- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is confirmed as a development reference and is not referenced by any production game mode (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). It is safe to keep out of shipped APKs.
- **Compression**: `blockman/gui/imageset/*.png` files are candidates for WebP conversion to reduce the 16 MB footprint.

## Open Risks

- **UI Asset Bloat**: The `blockman/gui/` folder remains the largest runtime asset contributor. Future rounds should prioritize consolidating UI atlases to reduce draw calls and memory usage.
- **APK Size**: While the current 44 MB runtime footprint is well within the 100 MB budget, adding new game modes or high-resolution assets must be strictly managed.

## Checks
- `du -sh blockman/` -> 74M
- `du -sh blockman/* | sort -rh` -> Verified top offenders.
- `grep -r "blockman-go-map-template" blockman/` -> Verified no production references.
- `SAFE`
