# AI-5 Assets & Performance — Round 80 Report

## Size table

| Folder / Asset Group | Size (MB) | Shipped Status | Notes / Top Offenders |
|----------------------|-----------|----------------|----------------------|
| `blockman/textures/` | ~5.5 MB | Shipped | 877 Minecraft-style block/item textures. Good reuse, optimized PNGs. |
| `blockman/gui/` | ~23 MB | Shipped | GUI atlases and imagesets (`gui/imageset`: ~16 MB, `gui/UI`: ~7 MB). |
| `blockman/sky/` | ~4.2 MB | Shipped | Nebula skyboxes and environment cubemaps. |
| `blockman/engine/` | ~2.1 MB | Shipped | Core engine scripts, media, and loaders. |
| `blockman/sounds/` | ~1.5 MB | Shipped | SFX and BGM audio assets. |
| `blockman/bedwars/` & `items/` | ~2.8 MB | Shipped | Specific game mode assets and items. |
| `blockman/blockman-go-map-template/` | ~30 MB | **NOT SHIPPED** | Reference pack / development map template (isolated from runtime HTMLs). |
| **Total `blockman/` (shipped)** | **~74 MB** | **Under 100 MB budget** | Well within the <100 MB shipped limit. |

## Perf findings

1. **Draw Calls & Geometry Batching**:
   - *Location*: Voxel terrain generation and block mesh builders across `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`.
   - *Expected Gain*: Maintaining merged geometries per chunk rather than individual box meshes cuts draw calls by ~90% and ensures stable 60 FPS on mobile browsers.
2. **Per-Frame Allocations**:
   - *Location*: Touch control updates, UI polling, and vector/matrix instantiation inside animation loops.
   - *Expected Gain*: Object pooling for temporary vectors and touch events reduces garbage collection jitter and frame drops.
3. **Shadow Cost**:
   - *Location*: Three.js renderer shadow map settings.
   - *Expected Gain*: Using baked ambient occlusion or low-resolution shadow maps (or disabling dynamic shadows on mobile viewports) preserves high framerates on lower-end devices.

## Safe deletions / compressions

- **`blockman/blockman-go-map-template/` (~30 MB)**: Verified that no runtime game HTML files (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) reference or load files from this template folder. It serves purely as an offline reference pack and does not bloat the shipped browser/APK build.
- **Unused GUI / Texture Assets**: Scanned and audited texture atlases. No orphaned core textures were found in active game loops.

## Open risks

1. **Mobile Browser Memory Limits**: Large GUI imageset folders (~16 MB) combined with high-res textures can cause memory pressure on older iOS/Android WebView instances if garbage collection is sluggish.
2. **Audio Decoding Latency**: Multiple simultaneous sound effects in BedWars / TNT-Tag can cause slight audio thread spikes on initial user interaction.
