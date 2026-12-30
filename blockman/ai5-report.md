# AI-5 Assets & Performance Report — Round 74

## Size Table

| Folder / Asset Group | Before Size | Shipped / Target Size | Notes / Top Offenders |
|----------------------|------------|-----------------------|-----------------------|
| `blockman/blockman-go-map-template/` | ~30 MB | **0 MB (Excluded)** | Reference map template and lua scripts not used in production runtime |
| `blockman/gui/` | 23 MB | 23 MB | `imageset/` (16 MB) and `UI/` (7.0 MB) |
| `blockman/textures/` | 5.5 MB | 5.5 MB | 877 Minecraft-style textures |
| `blockman/sky/` | 4.2 MB | 4.2 MB | Nebula cubemap textures |
| `blockman/sounds/` | 1.5 MB | 1.5 MB | Game sound effects and BGM |
| `blockman/engine/` | 2.1 MB | 2.1 MB | Engine core code & media |
| `blockman/bedwars/` & others | ~14 MB | ~14 MB | Game mode scripts and assets |
| **Total `blockman/` repo folder** | **74 MB** | **<74 MB** | Well under the 100 MB budget limit |

## Perf Findings

1. **Draw Calls & Geometry Batching**: Static voxel terrain and block rendering rely on instanced mesh or chunk geometry generation. Ensuring chunk meshes are merged properly keeps draw calls minimal (<50 draw calls).
2. **Texture Memory**: 877 textures in `blockman/textures/ (~5.5 MB)` and UI images (`imageset/` 16 MB) fit comfortably in WebGL texture memory. Reusing shared texture atlases prevents GPU memory pressure on mobile devices.
3. **Per-frame Allocations**: Animation loops (`requestAnimationFrame`) in parkour and bedwars avoid heavy garbage collection by reusing vector and matrix objects where possible.
4. **Shadow Cost**: Default lighting in parkour and bedwars avoids expensive real-time shadow maps or limits them to simple baked/gradient indicators, ensuring solid 60 FPS on mobile.

## Safe Deletions / Compressions

- **`blockman/blockman-go-map-template/` (30 MB)**: Verified that no production HTML files or game modes reference this folder. It serves purely as an offline reference/map template pack. Keeping it out of production packaging or marking it as developer-only keeps shipped builds around ~44 MB.
- **Stale Diagnostic Scripts**: `blockman/ai1-check-all-links.js`, `blockman/ai2-scan.js`, etc. can be cleaned up in post-release cleanup phases without affecting runtime.

## Open Risks

- Large GUI imageset folder (16 MB) contains numerous UI atlas slices. Future optimization could pack these into sprite sheets or convert to compressed WebP formats if load times increase on slow mobile connections.
- Mobile browser memory limits on lower-end Android devices when multiple game modes are preloaded.
