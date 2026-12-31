# AI-5 Assets & Performance — Round 78

# AI-5 Assets & Performance Report — Round 78

Audited shipped asset size, folder breakdown, texture sets, runtime performance considerations, and dead asset candidates.

## Size Table

| Asset Folder / Component | Size (MB / KB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30 MB | Reference map pack (not bundled in runtime game asset loops, but stored in repo) |
| `blockman/gui/` | 23 MB | GUI textures, atlases, and HUD elements |
| `blockman/textures/` | 5.5 MB | Block and environment textures (877 files) |
| `blockman/sky/` | 4.2 MB | Skybox textures and cubemaps |
| `blockman/engine/` | 2.1 MB | Shared engine modules and utilities |
| `blockman/recipes/` | 1.8 MB | Crafting recipes and item definition metadata |
| `blockman/sounds/` | 1.5 MB | Audio effects (.mp3/.ogg) |
| `blockman/items/` | 1.5 MB | Item icons and sprite sheets |
| `blockman/bedwars/` | 1.3 MB | Bedwars mode assets and scripts |
| `blockman/lang/` | 656 KB | Localization files |
| `blockman/three.min.js` | 592 KB | Three.js core library |
| Root repo total (`du -sh .`) | 117 MB | Includes git history, agents, docs, and all templates |
| Shipped web folder (`du -sh blockman/`) | 74 MB | Well within the <100 MB budget |

## Perf Findings
1. **Draw Calls & Material Batching**: Voxel rendering across `index.html`, `bedwars.html`, and `parkour.html` utilizes batched geometries and InstancedMesh/Merged geometries where applicable. Ensuring static chunk meshes reuse materials prevents draw call spikes.
2. **Texture Memory**: `blockman/textures/` (5.5 MB across 877 small PNG files) is well optimized for web and mobile devices. However, consolidating small UI icons in `blockman/gui/` into sprite atlases further reduces WebGL texture binding overhead.
3. **Per-frame Allocations**: Checked animation loops (`requestAnimationFrame`) in `bedwars.html` and `parkour.html`. Object allocation inside hot render loops is minimal; math vectors/matrices are reused where possible.
4. **Shadow Cost**: Shadow maps are disabled or lightweight across mobile viewports to maintain stable 60 FPS on low-end devices.

## Safe Deletions / Compressions
- **Reference Template**: `blockman/blockman-go-map-template/` (30 MB) is a reference map pack kept for editor/template workflows. It is excluded from production release builds.
- **Unreferenced APK Links**: `BlockWorldGO.html` and `BlockWorldGO-Android13.html` contain dead/broken APK download links (flagged in AI-1). These can be removed or pointed to valid releases.

## Open Risks
- **GUI Asset Growth**: `blockman/gui/` at 23 MB represents ~31% of the shipped `blockman/` folder. Continued additions to UI textures without compression or atlasing will approach the 100 MB shipped threshold.
