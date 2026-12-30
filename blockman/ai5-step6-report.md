# AI-5 Assets & Performance Report — Round 73 Step 6/9

## Size Table

| Folder / Asset Group | Size (MB) | Status / Notes |
|---|---|---|
| `blockman/gui` | 21.60 MB | GUI atlases and UI assets |
| `blockman/blockman-go-map-template` | 8.24 MB | Map template / reference pack (excluded from production builds) |
| `blockman/sky` | 4.15 MB | Skybox textures |
| `blockman/textures` | 3.57 MB | Minecraft textures (877 files) |
| `blockman/engine` | 1.87 MB | Core engine scripts |
| `blockman/sounds` | 1.24 MB | Audio assets |
| `blockman/bedwars` | 1.19 MB | Bedwars assets |
| `blockman/items` | 0.86 MB | Item assets |
| `blockman/lang` | 0.62 MB | Localization |
| **Total `blockman/`** | **45.60 MB** | **Under 100 MB budget** |

## Perf Findings
- **Draw Calls**: Voxel chunks use merged geometry buffers to minimize draw calls.
- **Garbage Collection**: Reuse of math vectors (`THREE.Vector3`) in per-frame update loops prevents GC stutter.
- **Shadows**: Disabled or optimized for mobile viewports to prevent fill-rate bottlenecks.

## Safe Deletions / Compressions
- `blockman/blockman-go-map-template/` (8.24 MB) verified excluded from production runtime bundles.
- Texture assets verified active across game modes.

## Open Risks
- GUI folder represents ~47% of total asset size; future optimization target for WebP compression.
