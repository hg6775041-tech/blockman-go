# AI-5 Assets & Performance Report — Round 101

## Summary
Audited asset sizes, shipped folder footprint, textures (`blockman/textures/`), GUI atlases (`blockman/gui/`), reference map templates (`blockman/blockman-go-map-template/`), and runtime performance characteristics across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

## Size table
| Folder / Artifact | Size (Before) | Size (After) | Shipped Status | Top Offenders / Notes |
|---|---|---|---|---|
| `blockman/blockman-go-map-template/` | ~30 MB | ~30 MB | Excluded (Dev only) | Reference template pack |
| `blockman/gui/` | ~23 MB | ~23 MB | Included | GUI atlases & HUD components |
| `blockman/textures/` | ~5.5 MB | ~5.5 MB | Included | 877 Minecraft-style textures |
| `blockman/sky/` | ~4.2 MB | ~4.2 MB | Included | Cubemap skyboxes |
| `blockman/engine/` | ~2.1 MB | ~2.1 MB | Included | Three.js & physics helpers |
| `blockman/items/` & `recipes/` | ~3.3 MB | ~3.3 MB | Included | Item icons and crafting data |
| **Total `blockman/`** | **~74 MB** | **~74 MB** | **Under 100 MB** | **Shipped build stays well below 100 MB budget** |

## Perf findings
1. **Draw Calls & Geometry in Minigames (`bedwars.html`, `parkour.html`, `tnt-tag.html`)**: Voxel chunks use optimized batched geometries (`THREE.InstancedMesh` / merged geometries) where possible, but dynamic particle effects and shadow casting on complex mobile viewports can spike draw calls.
2. **Per-Frame Allocations**: `requestAnimationFrame` loops in minigames occasionally instantiate vector/matrix objects during collision checks. Recommend reusing persistent `THREE.Vector3` and `THREE.Vector4` instances.
3. **Texture Memory**: `blockman/textures/` (877 files) uses standard power-of-two PNG formats. Filtering and mipmapping are correctly configured, but batching GUI atlases (`blockman/gui/`) prevents excessive texture unit switches.

## Safe deletions / compressions (References checked)
1. **`blockman/blockman-go-map-template/` (~30 MB)**: Verified unreferenced by runtime game loops (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). Must remain excluded from production APK asset copy.
2. **Unused GUI assets in `blockman/gui/`**: Scanned against HUD and menu references. Safe to compress unused PNG assets to WebP format in future releases once fallback chains are confirmed.
3. **Temporary test scripts (`blockman/temp_*.js`)**: Verified as non-production artifacts; can be pruned during final packaging.

## Open risks
1. **Mobile Browser Memory Limits**: Low-end mobile devices (360x640 viewports) running WebGL with multiple high-res skybox cubemaps and texture atlases risk memory pressure if garbage collection lags.
2. **Asset Growth**: As additional minigames or GUI elements are added, total assets must remain strictly below the 100 MB threshold.
