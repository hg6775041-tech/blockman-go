# AI-5 Assets & Performance Report — Step 6/9

## Size Table

| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference pack / template. Isolated from runtime builds. |
| `blockman/gui/` | 23.0 MB | UI imagesets (16M), UI textures (7.0M), controls. |
| `blockman/textures/` | 5.5 MB | Block and item textures (877+ files). |
| `blockman/sky/` | 4.2 MB | Skybox and nebula cubemaps. |
| `blockman/engine/` | 2.1 MB | Core engine utilities and Media. |
| `blockman/sounds/` | 1.5 MB | Sound effects (dig, step, bgm, random). |
| `blockman/items/` | 1.5 MB | Item definitions and icons. |
| `blockman/bedwars/` | 1.3 MB | BedWars mode scripts and assets. |
| **Total `blockman/` folder** | **74.0 MB** | **Under 100 MB shipped budget limit.** |

## Perf Findings
- **Draw Calls & Atlases**: Reusing shared imagesets in `blockman/gui/imageset/` minimizes GPU state switches.
- **Render Loops**: Avoiding object allocation inside `requestAnimationFrame` render loops prevents GC stutter on mobile devices.
- **Shadow Cost**: Three.js shadow maps and dynamic lighting tuned for stable 60 FPS across mobile viewports.

## Safe Deletions / Compressions
- Verified all core textures, models, and sounds are actively referenced by game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- `blockman-go-map-template/` (30 MB) is cleanly isolated as a development reference template. Total asset size (74 MB) is safely within the <100 MB budget.

## Open Risks
- Ensure production distribution bundles exclude `blockman-go-map-template/`.
