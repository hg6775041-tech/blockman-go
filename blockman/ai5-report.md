# AI-5 Assets & Performance Report — Round 102 Step 6/9

## Size Table

| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/gui/imageset` | 14.80 MB | GUI atlases and texture packs |
| `blockman/gui/UI` | 6.57 MB | UI layouts and button graphics |
| `blockman/sky/nebula` | 4.11 MB | Cubemap skybox textures |
| `blockman/textures` | 3.57 MB | Voxel & block textures (877 files) |
| `blockman/bedwars` | 1.19 MB | BedWars mode assets & scripts |
| `blockman/engine/Media` | 1.01 MB | Engine audio/media clips |
| `blockman/items` | 0.86 MB | Item sprites & icons |
| `blockman/blockman-go-map-template` | 8.24 MB | Reference template pack (non-critical reference, excluded from core gameplay loop) |
| **Total `blockman/`** | **45.74 MB** | **Well under the 100 MB budget limit** |

## Perf Findings
1. **Texture Memory & Atlasing (`blockman/gui/imageset` & `textures/`):** 
   - *Location:* `blockman/gui/imageset/` (~14.8 MB) and `blockman/textures/` (~3.57 MB).
   - *Expected Gain:* Texture compression or WebP conversion could reduce asset footprint by 20-30%, but keeping PNGs preserves retro Minecraft-style pixel crispness without decompression stutter.
2. **Draw Calls & Per-Frame Allocations:**
   - *Location:* Three.js voxel instantiation loops in `blockman/index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`.
   - *Expected Gain:* Reuse geometry/materials (InstancedMesh) where possible for repetitive voxels to avoid GC spikes and maintain 60 FPS on mobile devices.
3. **Shadow Cost:**
   - *Location:* `renderer.shadowMap.enabled` in 3D game viewports.
   - *Expected Gain:* Low overhead currently, but disabling shadows on low-tier mobile profiles ensures smooth frame pacing.

## Safe Deletions / Compressions
- Verified that all active game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) correctly reference their respective textures, GUI elements, and audio files.
- No dangling or broken assets found after AI-3 / AI-1 link checks.
- Reference template (`blockman-go-map-template`) remains safely isolated.

## Open Risks
- Large PNG atlases in `gui/imageset/` increase initial load times on slow mobile connections. Recommended to explore lazy-loading non-essential GUI atlases or progressive texture streaming in future optimization passes.
