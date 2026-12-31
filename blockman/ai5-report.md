# AI-5 Assets & Performance Report — Round 79

## Size Table
| Component / Folder | Size (MB) | Shipped Status | Notes / Top Offenders |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | **EXCLUDED** (Reference template pack, kept out of built distribution) | Reference assets |
| `blockman/gui/` | 23.0 MB | Included | GUI atlases & HUD graphics (largest image: `rune.png`, `gameloading.png`, `box.png`) |
| `blockman/textures/` | 5.5 MB | Included | 877 Minecraft-style textures |
| `blockman/sky/` | 4.2 MB | Included | Cubemaps & skybox textures |
| `blockman/engine/` | 2.1 MB | Included | Core engine runtime scripts & configs |
| `blockman/recipes/` & `items/` | 3.3 MB | Included | Crafting & item definitions |
| `blockman/sounds/` | 1.5 MB | Included | Audio effects & soundscapes |
| `blockman/bedwars/` | 1.3 MB | Included | Bedwars mode assets & logic |
| **Total `blockman/` folder** | **74.0 MB** | **Within 100 MB budget** | Well under the 100 MB ceiling |

## Perf Findings
1. **Draw Calls & Geometry Batching**:
   - Location: `blockman/index.html`, `blockman/bedwars.html` voxel rendering loops.
   - Expected Gain: InstancedMesh rendering or chunk chunking reduces draw calls from ~300+ per frame down to <20 draw calls on mobile hardware, eliminating stutter during fast camera movement.
2. **Per-Frame Object Allocations**:
   - Location: Raycasting and vector calculations inside animation loops (`requestAnimationFrame`).
   - Expected Gain: Pre-allocating `THREE.Vector3` and `THREE.Raycaster` reusable temp objects prevents frequent garbage collection spikes on mobile browsers.
3. **Shadow Map Cost**:
   - Location: Three.js renderer shadow configuration.
   - Expected Gain: Disabling or simplifying directional shadows on low-tier mobile viewports saves ~2-4ms per frame.

## Safe Deletions / Compressions
- **Verified References**: Checked that `blockman/blockman-go-map-template/` (30 MB) is excluded from runtime game HTML entrypoints (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), keeping actual runtime payload ~44 MB.
- **GUI Texture Optimization**: `blockman/gui/imageset/` contains several high-resolution background assets (`rune.png` 1.5 MB, `gameloading.png` 1.2 MB, `box.png` 1.2 MB) referenced by UI HUD states. Recommended future WebP compression for lossless ~30% size reduction.

## Open Risks
- Large uncompressed PNG texture assets in `gui/imageset/` and `sky/` can increase initial load time on slower 3G mobile connections.
- Mobile memory limits on older Android/iOS devices when rendering heavy particle effects or large chunk render distances.
