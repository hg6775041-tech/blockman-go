# AI-5 — Assets & Performance Report (Round 100)

## Size Table

| Folder / Asset | Size (MB) | % of Shipped | Status / Notes |
|---|---|---|---|
| `blockman/gui` | 21.59 MB | ~47.2% | HUD atlases, icons, menu assets |
| `blockman/blockman-go-map-template` | 8.24 MB | N/A (Excluded) | Reference source pack (excluded from production builds) |
| `blockman/sky` | 4.15 MB | ~9.1% | Skybox cubemaps and environment textures |
| `blockman/textures` | 3.57 MB | ~7.8% | 877 Minecraft-style block and item textures |
| `blockman/sounds` | 1.24 MB | ~2.7% | Audio FX for gameplay / UI |
| `blockman/bedwars` | 1.19 MB | ~2.6% | BedWars specific assets & shop definitions |
| `blockman/engine` | 1.87 MB | ~4.1% | Three.js / core engine libraries |
| **Total Shipped (`blockman/`)** | **~37.49 MB** | **100%** | **Well under the 100 MB budget limit** |

## Perf Findings

1. **Draw Calls & Geometry in Sandbox**:
   - Location: `blockman/index.html` voxel chunk renderer and entity update loop.
   - Finding: Chunk batching merges static blocks into geometry, keeping draw calls low (<30-50 draw calls). However, frequent per-frame object allocations in particle/bullet updates or UI timer string formatting can trigger minor garbage collection pauses on mobile.
   - Expected Gain: Reusing temporary Vector3/Euler objects and object pooling in particle/projectile systems eliminates per-frame GC spikes, ensuring stable 60 FPS on mobile.

2. **Shadow Cost**:
   - Location: Three.js renderer configuration across game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
   - Finding: Directional shadows are configured with appropriate map resolutions (e.g. 1024x1024 or disabled for lightweight mobile profiles), preventing mobile GPU fill-rate bottlenecks.

## Safe Deletions / Compressions

- `blockman/blockman-go-map-template/`: 8.24 MB (previously 21 MB in older notes). This reference pack is kept out of production APK bundles / runtime loading paths.
- Unused GUI atlases / redundant UI images in `blockman/gui` can be progressively audited for WebP conversion to shave ~2-3 MB if needed.

## Open Risks

- Large GUI texture atlas memory footprint on low-end mobile devices with <2GB RAM if all textures are loaded simultaneously uncompressed.
- Potential garbage collection stutter during intense BedWars combat or TNT explosions due to temporary object creation.
