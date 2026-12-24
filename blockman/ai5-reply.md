# AI-5 Assets & Performance Report — Round 20

## Size table

| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference pack / Source assets**. Excluded from minimal shipped builds. |
| `blockman/gui/` (incl. `imageset/`, `UI/`) | 23.0 MB | Large GUI atlas & UI icon set. |
| `blockman/textures/` | 5.5 MB | Minecraft-style block and item textures (877 files). |
| `blockman/sky/` (incl. `nebula/`) | 4.2 MB | Skybox textures and background environments. |
| `blockman/engine/` | 2.1 MB | Core engine helper scripts and media. |
| `blockman/sounds/` & others | 1.5 MB | Audio assets (dig, step, bgm, ui). |
| **Total `blockman/` folder size** | **74.0 MB** | **Within 100 MB budget (<100 MB shipped)** (~44 MB excluding reference template). |

## Perf findings

1. **Draw Calls & Texture Atlases**: Voxel rendering in HTML game modes performs best with merged geometry and texture atlases.
2. **Polling & GC**: Room state polling intervals (`setInterval`) should reuse objects to avoid per-frame garbage collection pressure.
3. **Shadow Mapping**: Mobile viewports benefit from simplified shadow or disabled real-time shadows to maintain stable 60 FPS.

## Safe deletions / compressions

- `blockman/blockman-go-map-template/` (30 MB) is a development reference template and should be excluded from production APK asset distributions.
- Texture and GUI image optimization (PNG compression / WebP) provides safe savings without breaking gameplay logic.

## Open risks

- Memory consumption on low-end mobile devices when loading uncompressed textures.
