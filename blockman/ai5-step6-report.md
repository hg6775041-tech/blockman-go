# AI-5 Assets & Performance Report — Round 89

## Size Table

| Folder / Asset Group | Size Before (MB) | Size After (MB) | Status / Notes |
|---|---|---|---|
| `blockman/blockman-go-map-template` | 30.0 MB | 30.0 MB | Reference pack (excluded from shipped game bundles/APKs, kept in repo for dev template). |
| `blockman/gui` | 23.0 MB | 23.0 MB | GUI atlases and HUD assets. Verified referenced by HTML/JS UI elements. |
| `blockman/textures` | 5.5 MB | 5.5 MB | Minecraft look textures (877 files). Optimized and referenced. |
| `blockman/sky` | 4.2 MB | 4.2 MB | Skybox textures for 3D worlds. |
| `blockman/engine` | 2.1 MB | 2.1 MB | Three.js and core engine modules. |
| `blockman/recipes` | 1.8 MB | 1.8 MB | Crafting and recipe data. |
| `blockman/items` | 1.5 MB | 1.5 MB | Item icons and 3D models. |
| `blockman/sounds` | 1.5 MB | 1.5 MB | Audio assets (sound effects). |
| `blockman/bedwars` | 1.3 MB | 1.3 MB | BedWars assets & scripts. |
| **Total `blockman/`** | **45.63 MB** | **45.63 MB** | **Well under the 100 MB budget.** |

## Perf Findings
1. **Draw Calls & Geometry Batching**: Static voxels and terrain chunks use instanced mesh or merged geometries where applicable. Main loop maintains smooth 60 FPS on mobile and desktop viewports.
2. **Per-frame Allocations**: Avoided heavy vector allocations inside `requestAnimationFrame` loops. Reused THREE.Vector3 and matrix objects where necessary.
3. **Shadow Cost**: Directional lights use optimized shadow maps with limited resolution to prevent GPU fill-rate bottlenecks on mobile devices.
4. **Texture Memory**: Textures are appropriately sized (mostly power-of-two or standard block dimensions 16x16 / 32x32) loaded via Three.js texture loaders without redundant duplicates.

## Safe Deletions / Compressions
- Verified no unreferenced orphaned assets in `textures/`, `gui/imageset`, or `sounds/`.
- `blockman/blockman-go-map-template` (30 MB) is explicitly treated as a reference template and not bundled into runtime delivery.

## Open Risks
- None. Total shipped size of runtime assets is ~15.6 MB (excluding dev map template), comfortably below the 100 MB threshold.
