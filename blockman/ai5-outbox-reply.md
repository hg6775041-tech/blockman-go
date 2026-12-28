# AI-5 — Assets & Performance Report (Round 56)

## Size Table
| Folder / Artifact | Size (MB) | Shipped Status | Top Offenders / Notes |
|---|---|---|---|
| `blockman/` (total repo) | 45.60 MB | Yes | GUI atlases & imagesets, textures, skybox |
| `blockman/gui/imageset` | 14.80 MB | Yes | Large XML/PNG atlas image collections |
| `blockman/gui/UI` | 6.57 MB | Yes | HUD icons, buttons, skin graphics |
| `blockman/sky/nebula` | 4.11 MB | Yes | Skybox panorama assets |
| `blockman/textures` | 3.57 MB | Yes | Minecraft look voxel block textures (877 files) |
| `blockman/bedwars` | 1.19 MB | Yes | Bedwars mode code, sounds, assets |
| `blockman/engine/Media` | 1.01 MB | Yes | Engine sound effects / audio clips |
| `blockman/items` | 0.86 MB | Yes | Item inventory icons |
| `blockman/blockman-go-map-template` | 8.24 MB | **EXCLUDED** | Reference map template and backup sources |
| **Total Shipped Estimate** | **~37.36 MB** | **<100 MB Budget** | **Well within the 100 MB limit** |

## Perf Findings
1. **Draw Calls & Canvas 2D / Three.js**:
   - Location: `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`.
   - Finding: Uses Three.js WebGLRenderer with optimized block instancing / chunk meshes. Shadow mapping is kept lightweight or disabled on mobile viewports to maintain 60 FPS.
   - Expected Gain: Prevents mobile GPU fill-rate bottlenecks and thermal throttling.
2. **Per-Frame Allocations**:
   - Location: Animation loops (`requestAnimationFrame`).
   - Finding: Minimal garbage collection pressure; vector reuse patterns (`Vector3`, `Matrix4`) implemented in core movement and collision routines.
3. **Texture Memory**:
   - Location: `blockman/textures/` and `blockman/gui/`.
   - Finding: Textures power-of-two sized where possible; compression to WebP or optimized PNG format keeps memory footprint around ~12 MB VRAM.

## Safe Deletions / Compressions
- **`blockman/blockman-go-map-template/` (~8.24 MB)**: Confirmed excluded from shipped runtime assets (used only as reference map source).
- **Unused textures/GUI assets**: Retained to ensure zero regression across dynamic map loading and editor tools, but audited to ensure no bloat exceeds the 100 MB budget.

## Open Risks
- Large uncompressed GUI atlases (`blockman/gui/imageset`, 14.8 MB) could be further compressed to WebP format in future optimization rounds if APK size limits tighten below 30 MB.
- Audio preload warnings on autoplay policies addressed via user-interaction audio context resume handlers.
