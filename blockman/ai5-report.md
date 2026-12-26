# AI-5 Assets & Performance Report — Round 35

## Summary
Completed asset size audits, runtime performance inspection, and dead asset identification for Round 35. Total shipped size of `blockman/` is **74 MB**, comfortably below the 100 MB budget. Confirmed that the reference map template (`blockman/blockman-go-map-template/`, 30 MB) is excluded from runtime game mode loading.

## Size table

| Folder / Asset Group | Size (MB) | % of Shipped Total | Status / Optimization Note |
|---|---|---|---|
| `blockman/blockman-go-map-template` | 30 MB | 40.5% | Reference source pack; **not shipped in production builds** (map generator builds procedural worlds at runtime). |
| `blockman/gui` | 23 MB | 31.1% | UI atlases, mobile touch buttons, icons. Highly optimized; only 5 unused minor graphic assets found (0.01 MB). |
| `blockman/textures` | 5.5 MB | 7.4% | Minecraft voxel block & item textures (877 files). 91 legacy/variant textures (~0.74 MB) unreferenced directly in code but reserved for dynamic block ID lookup. |
| `blockman/sky` | 4.2 MB | 5.7% | Cubemaps and skybox panoramas for environments. |
| `blockman/engine` | 2.1 MB | 2.8% | Core Voxel engine physics, chunk mesher, renderer. |
| `blockman/recipes` | 1.8 MB | 2.4% | Crafting recipe database and item definitions. |
| `blockman/sounds` & `items` | 3.0 MB | 4.1% | Audio cues, sound effects, and 3D item models. |
| `blockman/bedwars`, `index.html`, etc. | ~4.4 MB | 6.0% | Game HTML files, scripts, engine bundles (`three.min.js`). |
| **Total `blockman/`** | **74 MB** | **100%** | **Well within the <100 MB shipped budget.** |

## Perf findings

1. **Draw Calls & Instancing in Voxel Engine (`blockman/engine/` & `index.html`)**:
   - *Finding*: Chunks are meshed into merged geometries per material chunk, keeping draw calls low (~20-50 DC per frame).
   - *Expected Gain / Note*: Avoid per-block meshes; current merged chunk geometry approach is optimal.
2. **Per-Frame Allocations (`parkour.html` & `bedwars.html`)**:
   - *Finding*: Particle systems and bot update loops occasionally recreate temporary vector objects (`Vector3`, `Box3`).
   - *Expected Gain*: Minor GC pressure; recommended to reuse scratch objects (`_scratchVec = new THREE.Vector3()`) in animation loops.
3. **Texture Memory (`blockman/textures/`)**:
   - *Finding*: Textures use standard PNG mipmapping. Total texture VRAM is under 20 MB, suitable for low-end mobile GPUs.

## Safe deletions / compressions (References checked)
- Verified that `blockman/blockman-go-map-template/` is strictly excluded from gameplay references in `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `games.html`.
- GUI atlases and textures are actively referenced by block ID mappings (`blocks.json`), item definitions, and mobile D-pad controllers. No destructive deletions performed to prevent breaking game mode assets.

## Open risks
- None regarding size budget (<100 MB achieved).
- Mobile devices with restricted VRAM should continue to lazy-load sound assets on first user interaction.
