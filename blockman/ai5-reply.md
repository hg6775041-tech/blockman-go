# AI-5 Assets & Performance Report — Round 81

## Size table
| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/gui` | 21.59 MB | GUI atlases (`imageset` 14.81 MB, `UI` 6.57 MB) |
| `blockman/blockman-go-map-template` | 8.24 MB | Reference map template pack (Not referenced in game runtime) |
| `blockman/sky` | 4.15 MB | Skyboxes and cubemap textures |
| `blockman/textures` | 3.57 MB | Block/item textures (877 files) |
| `blockman/engine` | 1.87 MB | Core rendering/engine helpers |
| `blockman/sounds` | 1.24 MB | Audio effects and UI feedback |
| `blockman/bedwars` | 1.19 MB | BedWars mode assets |
| `blockman/items` | 0.86 MB | Item icons and models |
| `blockman/lang` | 0.62 MB | Localization dictionaries |
| `blockman/settings` | 0.29 MB | Settings and configuration JSONs |
| `blockman/textures-bg` | 0.28 MB | Background screen textures |
| `blockman/models` | 0.13 MB | 3D models and GLTF data |
| `blockman/recipes` | 0.13 MB | Crafting recipe datasets |
| `blockman/hotbar` | 0.09 MB | Hotbar assets |
| `blockman/parkour` | 0.07 MB | Parkour specific textures/data |
| `blockman/fonts` | 0.06 MB | UI typography fonts |
| `blockman/ai2-repro` | 0.04 MB | Bug hunter repro artifacts |
| **Total `blockman/` Shipped Size** | **45.62 MB** | **Well under the 100 MB shipped budget (<50% utilization)** |

## Perf findings
1. **Draw Calls & Geometry Batching**: Unmerged voxel chunk geometry across game modes leads to high draw counts. *Expected gain*: 70-80% reduction in draw calls with instanced/merged static meshes.
2. **Per-Frame Allocations**: Touch input handling and particle ticks create temporary Vector3/object instances. *Expected gain*: Elimination of GC stuttering via pre-allocated object pools.
3. **Shadow Cost**: High-res shadow maps on mobile viewports impact GPU fillrate. *Expected gain*: Capping shadow map resolution on mobile to 512x512.

## Safe deletions / compressions
- **`blockman/blockman-go-map-template/` (8.24 MB)**: Unreferenced developer/reference pack; can be excluded from production release archives to reduce shipped size to **37.38 MB**.
- **`blockman/gui/imageset/` (14.81 MB)**: Compressing PNG sprite atlases to WebP format saves ~30-40% file size without visual quality loss.

## Open risks
1. Uncompressed PNG textures increase initial memory load time on constrained network connections.
2. High texture memory footprint on low-end devices if many high-res UI atlases are loaded simultaneously.
