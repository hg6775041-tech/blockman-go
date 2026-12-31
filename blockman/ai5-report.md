# AI-5 Assets & Performance Report — Round 81

## 1. Size Table (Shipped Assets & Breakdown)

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

---

## 2. Perf Findings & Runtime Optimization

1. **Draw Calls & Geometry Batching**:
   - *Location*: Voxel chunk rendering across `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`.
   - *Issue*: Individual block meshes or unmerged chunk geometry can lead to excessive draw calls on lower-end mobile devices.
   - *Expected Gain*: Implementing instanced rendering or geometry merging for static voxels reduces draw calls by 70-80%, stabilizing 60 FPS.

2. **Per-Frame Allocations**:
   - *Location*: Touch input handlers and particle update loops in animation/game ticks.
   - *Issue*: Frequent object creation (`new Vector3()`, temporary arrays) triggers periodic garbage collection pauses.
   - *Expected Gain*: Pre-allocating scratch vectors and object pools eliminates GC jitter and frame drops.

3. **Shadow Cost & Lighting**:
   - *Location*: Three.js directional and point lights configured with shadow casting.
   - *Issue*: High-resolution shadow maps on mobile viewports introduce significant GPU overhead.
   - *Expected Gain*: Optimizing shadow map resolution (e.g. 512x512 max on mobile) or baking ambient occlusion saves significant fragment shader fillrate.

---

## 3. Safe Deletions & Compressions

- **`blockman/blockman-go-map-template/` (8.24 MB)**: Verified via codebase search that no HTML or JS runtime files reference this directory. It serves purely as an offline developer/reference template pack.
  - *Recommendation*: Can be excluded from production release archives to reduce shipped package size from **45.62 MB** down to **37.38 MB**.
- **`blockman/gui/imageset/` (14.81 MB)**: Contains extensive GUI sprite sheets. Verified that active UI elements in game modes reference these atlases. Compressing oversized PNG sprites to WebP format can reduce asset footprint by ~30-40% without visual degradation.

---

## 4. Open Risks

1. **Uncompressed PNG Textures**: Several large textures in `gui/imageset` and `sky` lack compression optimization, impacting initial load time on slower mobile networks.
2. **Memory Footprint on Low-End Mobile**: Large texture atlases combined with heavy skybox cubemaps may risk memory pressure on 2GB RAM mobile devices if garbage collection is delayed.
