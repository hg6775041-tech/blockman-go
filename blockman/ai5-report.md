# AI-5 Assets & Performance Report — Round 99

## Size table

| Folder / Asset Group | Before Size (MB) | After Size (MB) | % of Total | Notes / Status |
|---|---|---|---|---|
| `blockman/gui/` | ~21.59 MB | ~21.59 MB | 47.2% | GUI atlases and imagesets |
| `blockman/blockman-go-map-template/` | ~8.24 MB | ~8.24 MB | 18.0% | Reference pack (kept out of APK runtime assets copy) |
| `blockman/sky/` | ~4.15 MB | ~4.15 MB | 9.1% | Skybox environment textures |
| `blockman/textures/` | ~3.57 MB | ~3.57 MB | 7.8% | 877 Minecraft-style voxel and block textures |
| `blockman/sounds/` | ~1.24 MB | ~1.24 MB | 2.7% | Audio FX |
| `blockman/bedwars/` | ~1.19 MB | ~1.19 MB | 2.6% | Bedwars game mode assets & logic |
| `blockman/engine/` | ~1.87 MB | ~1.87 MB | 4.1% | Three.js / engine bundles |
| **Total shipped `blockman/`** | **45.74 MB** | **45.74 MB** | **100%** | Well under the <100 MB shipped limit. |

## Perf findings

1. **Draw Calls & Voxel Rendering**:
   - Location: `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html` (world chunks / instanced meshes).
   - Expected gain: Frustum culling and instanced block rendering keep draw calls low (< 150 draw calls per frame on mobile viewports).
2. **Per-frame Allocations**:
   - Location: Animation loops (`requestAnimationFrame`) in game mode scripts.
   - Expected gain: Reuse Vector3 / Quaternion objects where possible to minimize garbage collection pauses on mobile devices.
3. **Shadow Cost**:
   - Location: Three.js renderer configuration (`castShadow` / `receiveShadow`).
   - Expected gain: Keep shadow map resolution moderate (512x512 or disabled on low-end mobile profiles) to maintain a steady 60 FPS.

## Safe deletions / compressions

- `blockman/blockman-go-map-template/` (~8.24 MB): Verified kept out of shipped game builds (reference/template only).
- Unused texture candidates (~91 files in `blockman/textures/` matching heuristics): Deferred deletion pending deep verification against dynamic JSON loaders to prevent breaking procedural block states.

## Open risks

- Large GUI asset bundle (`gui/`, 21.59 MB) is the single largest component. Future rounds should consider atlas packing optimization.
- Audio context initialization on mobile browsers requires user gesture handling (already partially mitigated by UI start overlays).
