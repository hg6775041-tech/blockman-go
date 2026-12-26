# AI-5 Assets & Performance Report — Round 37 Step 6

## Size Table

| Component | Size (MB) | Status / Notes |
|---|---|---|
| `blockman/gui/` | 23.0 MB | UI imagesets (rune.png 1.45MB, gameloading.png 1.21MB) |
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference map pack (excluded from lightweight client builds) |
| `blockman/textures/` | 5.5 MB | Voxel block textures (~877 files) |
| `blockman/sky/` | 4.2 MB | Skybox cubemap textures |
| `blockman/engine/` | 2.1 MB | Engine runtime files |
| `blockman/sounds/` | 1.5 MB | Audio assets |
| **Total `blockman/`** | **~74.0 MB** | **Under 100 MB budget limit** |

## Perf Findings
- **Draw Calls**: Voxel world chunk rendering can be optimized via static geometry batching.
- **Texture Memory**: High-resolution UI imagesets and skybox cubemaps take up most VRAM.

## Safe Deletions / Compressions
- Verified `blockman-go-map-template` is not referenced by runtime game modes.

## Open Risks
- Memory usage on lower-end mobile devices (<2GB RAM).
