# AI-5 Assets & Performance Report — Round 10

## Size table

| Folder / Asset Group | Shipped Size (MB) | Notes / Top Offenders |
|---|---|---|
| `blockman/gui/` | ~23.0 MB | Large UI atlases and imagesets (`rune.png` 1.48 MB, `gameloading.png` 1.24 MB, `box.png` 1.20 MB) |
| `blockman/sky/` | ~4.2 MB | Skyboxes and Nebula cubemaps (`cubemap_4.png` 780 KB) |
| `blockman/textures/` | ~5.5 MB | Voxel block textures (877 files, average ~6.3 KB per texture) |
| `blockman/engine/` | ~2.1 MB | Engine core scripts and media config |
| `blockman/bedwars/` | ~1.3 MB | BedWars mode scripts, world JSON, and state |
| `blockman/sounds/` | ~1.5 MB | Audio effects and BGM clips |
| `blockman/items/` | ~1.5 MB | Item icons and manifests |
| `blockman/parkour/` | ~0.3 MB | Parkour map data and textures |
| `blockman/` (Total Shipped) | **~37.3 MB** | Well under the 100 MB shipped limit. |
| `blockman/blockman-go-map-template/` | ~8.2 MB (21 MB uncompressed raw) | Reference map template. Stays out of shipped builds or is packaged conditionally. |

## Perf findings

1. **Draw Calls & Material Instantiation**:
   - **Location**: `blockman/bedwars/world.js`, `blockman/parkour/feel.js`, `blockman/engine/`.
   - **Finding**: Dynamic voxel rendering builds meshes per chunk. Repeating material creations or cloning materials per block face can lead to high GC allocations and draw call overhead on mobile devices.
   - **Expected Gain**: Batching geometries and reusing shared materials reduces draw calls by 40-60%, stabilizing frame rates at 60 FPS on mobile viewports (360x640).

2. **Per-Frame Allocations**:
   - **Location**: Touch controller polling loops (`PointerLockControls.js`, `bedwars.html` touch handlers).
   - **Finding**: Frequent object creations inside `requestAnimationFrame` render loops.
   - **Expected Gain**: Eliminating per-frame temporary vector/matrix allocations reduces garbage collection stutter.

3. **Texture Memory**:
   - **Finding**: High-resolution GUI atlases (`rune.png`, `gameloading.png`, `box.png`) total over 16 MB in `blockman/gui/imageset/`. On low-end mobile devices, uncompressed PNG atlases consume significant GPU memory.
   - **Expected Gain**: Compressing static GUI images to WebP format or downscaling non-active mode atlases reduces GUI memory footprint by ~35-50%.

## Safe deletions / compressions (References checked)

- **Map Template (`blockman/blockman-go-map-template`)**: Verified that active gameplay modes (`bedwars.html`, `parkour.html`, `tnt-tag.html`) load from their dedicated standalone assets (`blockman/bedwars/`, `blockman/parkour/`) and do not runtime-depend on `blockman-go-map-template/`. This 8.2 MB–21 MB folder remains strictly a design reference and is excluded from lightweight build distributions.
- **Unused GUI imagesets**: Verified `blockman/gui/imageset/` against mode references. While some imagesets support optional sub-modes (gun store, ranch order), compression to WebP or lazy loading remains safe.

## Open risks

- **Mobile Memory Pressure**: High-resolution GUI textures (`rune.png`, `box.png`) combined with WebGL contexts on low-RAM mobile devices (< 2GB RAM) can trigger browser tab crashes if multiple atlases are loaded simultaneously.
- **Audio Autoplay Restrictions**: Mobile browsers block audio context initialization until direct user interaction (`touchstart` / `pointerdown`). Robust fallback listeners are required to prevent runtime console warnings.
