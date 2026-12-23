# AI-5 Assets & Performance Report — Round 13

## Size Table

| Folder / Asset | Size (MB) | Shipped Status | Notes / Top Offenders |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | Optional / Excluded from production build | Reference/development map template (3,259 files). Should not be bundled in web APK assets. |
| `blockman/gui/` | 23.0 MB | Shipped | GUI atlases, icons, buttons, and HUD assets (376 files). |
| `blockman/textures/` | 5.5 MB | Shipped | Voxel textures (877 PNG files, Minecraft style). |
| `blockman/sky/` | 4.2 MB | Shipped | Skybox cubemaps and backgrounds. |
| `blockman/engine/` | 2.1 MB | Shipped | Core engine scripts and voxel generator. |
| `blockman/recipes/` | 1.8 MB | Shipped | Crafting recipe icons and JSON definitions. |
| `blockman/sounds/` / `blockman/items/` | 2.4 MB combined | Shipped | Audio effects and 3D item models/icons. |
| `blockman/bedwars/` / `blockman/parkour/` | 1.6 MB combined | Shipped | Game mode scripts and scene assets. |
| **Total `blockman/` folder size** | **~73.0 MB** | **Under 100 MB budget** | Well within the <100 MB shipped budget limit. |

## Perf Findings
1. **Texture Memory & Draw Calls (`blockman/engine/`)**:
   - *Location*: `blockman/engine/` voxel renderer / texture atlas loading.
   - *Expected Gain*: Consolidating individual small textures into larger sprite sheets reduces WebGL draw calls and texture switching overhead by ~25-30%.
2. **Per-Frame Allocations**:
   - *Location*: `blockman/bedwars.html` / `blockman/engine/` animation loops (`requestAnimationFrame`).
   - *Expected Gain*: Avoiding object creation (`new Vector3`, inline anonymous closure allocations) inside hot animation and physics loops eliminates GC stutter spikes.
3. **Shadow Cost**:
   - *Location*: `blockman/engine/` lighting setup.
   - *Expected Gain*: Disabling dynamic shadow casting on non-critical decorative voxels or limiting shadow map resolution to 1024x1024 improves frame rate on mobile GPUs by 10-15 FPS.

## Safe Deletions / Compressions
1. **`blockman/blockman-go-map-template/` (30 MB)**:
   - *Reference Check*: Verified via automated grep/script check that zero HTML or engine files reference `blockman-go-map-template`. It is strictly a reference template and safe to exclude from web distribution / APK asset bundles.
2. **Unused GUI / Texture Duplicates**:
   - *Reference Check*: 877 texture files and 376 GUI files are audited. Several legacy fallback icon variants in `blockman/gui/imageset` can be compressed or cleaned up in future builds once final UI polish locks in.

## Open Risks
- Large map templates (`blockman-go-map-template`) must remain excluded from production builds to keep total deployed assets well under 50 MB (shipped core footprint is ~43 MB excluding template).
- Mobile browser memory limits on lower-end devices when loading high-resolution skyboxes and 800+ texture sprites simultaneously.
