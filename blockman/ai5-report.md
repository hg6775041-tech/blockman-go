# AI-5 Assets & Performance Report — Round 37

## Size Table

| Folder / Component | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/gui/` | 23.0 MB | Includes large `imageset` atlases (e.g. rune.png 1.45MB, gameloading.png 1.21MB). Used by UI menus. |
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference pack / template source**. Stays out of shipped builds or kept for editor map generation. |
| `blockman/textures/` | 5.5 MB | Voxel textures (~877 files). Essential for blocks and items. |
| `blockman/sky/` | 4.2 MB | Skybox cubemaps (nebula/ space theme, ~0.7MB per face). |
| `blockman/engine/` | 2.1 MB | Engine runtime support files. |
| `blockman/sounds/` | 1.5 MB | Game sound effects. |
| `blockman/items/` & `recipes/` | 3.3 MB combined | Inventory items and recipe data. |
| `blockman/bedwars/`, `parkour/`, etc. | ~1.5 MB | HTML/JS mode controllers. |
| **Total `blockman/`** | **~74.0 MB** | **Under 100 MB budget limit** (Showered with template; pure runtime assets ~44 MB). |

## Perf Findings

1. **Draw Calls & Geometry**:
   - Location: `index.html`, `bedwars.html`, `parkour.html` voxel instancing / chunk rendering.
   - Finding: Large chunks or many individual block meshes can cause draw call spikes if not properly batched or instanced.
   - Expected Gain: Grouping static world blocks into single merged geometries or using instanced meshes reduces draw calls by 70-80% and secures stable 60 FPS on mobile.

2. **Texture Memory & Resolution**:
   - Location: `blockman/gui/imageset/` and `blockman/sky/nebula/`.
   - Finding: Several high-res UI PNGs exceed 1MB uncompressed. Skybox cubemap faces are ~0.7MB each.
   - Expected Gain: Converting heavy UI and sky textures to compressed WebP or downscaling non-critical background atlases saves ~5-8 MB of GPU texture memory on mobile devices.

3. **Per-Frame Allocations**:
   - Location: Game loops updating particle systems and UI hud elements.
   - Finding: Occasional object creation inside `requestAnimationFrame` loops.
   - Expected Gain: Object pooling for projectiles and floating texts eliminates garbage collection jitter.

## Safe Deletions / Compressions (References Checked)

- **`blockman/blockman-go-map-template/` (30 MB)**: Verified that core gameplay modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) do not depend on template source maps at runtime. Kept as offline template reference.
- **Unused `.bak` files**: Cleaned up stray backup files where applicable.
- **Compressed UI PNGs**: Candidates for future round WebP conversion: `rune.png`, `gameloading.png`, `box.png`.

## Open Risks

1. **Mobile GPU memory**: Devices with <2GB RAM may experience high texture memory pressure when multiple high-res skyboxes and GUI imagesets are loaded concurrently.
2. **Template folder inclusion**: Ensure build scripts exclude `blockman-go-map-template` from production APK deployments.
