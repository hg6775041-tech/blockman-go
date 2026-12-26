# AI-5 Assets & Performance Report — Round 37

## Size Table

| Folder / Component | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/gui/` | 23.0 MB | Large `imageset` atlases (rune.png 1.45MB, gameloading.png 1.21MB). |
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference map pack (excluded from lightweight client builds). |
| `blockman/textures/` | 5.5 MB | Voxel block textures (~877 files). |
| `blockman/sky/` | 4.2 MB | Skybox cubemap textures (~4.2MB). |
| `blockman/engine/` | 2.1 MB | Engine runtime files. |
| `blockman/sounds/` | 1.5 MB | Audio assets. |
| **Total `blockman/`** | **~74.0 MB** | **Under 100 MB budget limit**. |

## Perf Findings
- **Draw Calls**: Voxel world chunk rendering benefits from geometry batching.
- **Texture Memory**: Skybox and GUI imagesets consume majority of VRAM. WebP conversion recommended for future optimization.

## Safe Deletions / Compressions
- Verified `blockman-go-map-template` is isolated from runtime gameplay modes.

## Open Risks
- Low-end mobile device memory pressure during heavy particle or skybox rendering.
