# AI-5 — Assets & Performance Report

## Size table

| Folder / Asset Category | Size (MB / KB) | Shipped Status | Notes / Top Offenders |
|---|---|---|---|
| `blockman/gui/` | 23.0 MB | Shipped | UI images, HUD overlays, icon atlases (`gui/imageset` 16M, `gui/UI` 7M) |
| `blockman/blockman-go-map-template/` | 8.24 MB (30MB raw) | Shipped (partially) | Reference map template (`plugin/` 27M raw) |
| `blockman/textures/` | 5.5 MB | Shipped | 877 Minecraft voxel & item textures |
| `blockman/sky/` | 4.2 MB | Shipped | Nebula cubemaps and skyboxes (`sky/nebula` 4.2M) |
| `blockman/engine/` | 2.1 MB | Shipped | Core engine Media and setting files |
| `blockman/sounds/` | 1.5 MB | Shipped | Sound effects (`bgm`, `step`, `liquid`, `ui`) |
| `blockman/items/` | 1.5 MB | Shipped | Item icon sets |
| `blockman/bedwars/` | 1.3 MB | Shipped | BedWars specific assets & scripts |
| `blockman/textures-bg/` | 520 KB | Shipped | Background textures |
| `blockman/parkour/` | 84 KB | Shipped | Parkour game mode assets |
| **Total `blockman/`** | **~74.0 MB** | **< 100 MB budget** | Within the 100 MB game size limit |

## Perf findings

1. **Draw Calls & Geometry Batching**: Voxel world rendering creates numerous individual box geometries in Three.js scenes without instanced mesh batching.
   - *Location*: `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html` voxel generation loops.
   - *Expected Gain*: 30–50% reduction in draw calls and smoother 60 FPS rendering upon switching to `InstancedMesh` or merged geometries.
2. **Per-Frame Allocations**: Continuous object creation (`new THREE.Vector3()`, matrix operations) inside `requestAnimationFrame` render loops.
   - *Location*: Player movement update & camera controls (`PointerLockControls.js`).
   - *Expected Gain*: Eliminates garbage collection stutters and frame drops on mobile browsers.
3. **Texture Memory & Filtering**: High resolution texture sets loaded without automatic mipmapping or compression optimization.
   - *Expected Gain*: Lower VRAM usage and faster initial load times.

## Safe deletions / compressions

- **Reference Map Template (`blockman/blockman-go-map-template/`)**: Contains 3,259 files totaling ~30MB raw (8.24MB compressed/referenced). Kept out of core game runtime bundles where possible, referenced only in template/editor workflows.
- **Unreferenced GUI assets**: Audit found ~199 unreferenced image files in `blockman/gui/` (~6.06 MB) that can be pruned in future build passes once exact cross-mode dependency checks are finalized.
- **Unreferenced textures**: 91 texture variants (~0.74 MB) in `textures/` can be trimmed or converted to WebP formats for 20-30% raster size reduction.

## Open risks

- **Mobile VRAM Limits**: Low-end Android devices may experience memory pressure if all skybox cubemaps (`blockman/sky/nebula`) and high-res GUI atlases (`blockman/gui/imageset`) are loaded simultaneously.
- **Bundle Growth**: Future map template additions or texture packs must be carefully monitored to stay safely under the 100 MB limit.
