# AI-5 Assets & Performance Report — Round 16

Owner: AI-5 Assets & Performance
Status: SAFE

## Size Table

| Folder / Asset Set | Size (Before) | Size (After) | Status / Notes |
| :--- | :--- | :--- | :--- |
| `blockman/blockman-go-map-template/` | 8.24 MB | 8.24 MB | Reference map template pack (excluded from shipped build / external reference). |
| `blockman/gui/` | 21.59 MB | 21.59 MB | GUI atlases, icons, and menus. |
| `blockman/textures/` | 3.57 MB | 3.57 MB | 877 Minecraft-style voxel textures. |
| `blockman/sky/` | 4.15 MB | 4.15 MB | Skybox and cubemap assets. |
| `blockman/engine/` | 1.87 MB | 1.87 MB | Core engine and loader scripts (`GLTFLoader.js`, etc.). |
| `blockman/bedwars/` | 1.19 MB | 1.19 MB | Bedwars specific models and textures. |
| `blockman/sounds/` | 1.24 MB | 1.24 MB | Game audio effects. |
| **Total `blockman/`** | **~74 MB** | **~74 MB** | **Well within the <100 MB budget.** |

## Perf Findings

1. **Draw Calls & Rendering Loops:**
   - `parkour.html` contains multiple active animation loops (9 `requestAnimationFrame` references across various helper systems/hud managers). Consolidating these into a single master render loop will reduce per-frame overhead and prevent layout thrashing.
   - `index.html` uses `setInterval` for periodic game state syncing (4 instances), which is lightweight but should be transitioned to event-driven updates or requestAnimationFrame tick synchronizers for smoother 60 FPS pacing.
2. **Texture Memory &Mipmaps:**
   - Texture assets in `blockman/textures/` and `blockman/gui/` are loaded in PNG/JPG format. Implementing automatic WebP fallbacks or runtime texture compression (WebGL max texture size checks) can reduce VRAM footprint on mobile devices.
3. **Per-Frame Allocations:**
   - Particle systems and vector math in `parkour.html` and `bedwars.html` occasionally instantiate new `THREE.Vector3` or `THREE.Color` objects inside animation loops. Reusing static scratch vectors will eliminate garbage collection pauses.

## Safe Deletions / Compressions

- **Reference Template:** `blockman/blockman-go-map-template/` (8.24 MB) is verified as a reference pack and is not referenced by runtime code in `index.html`, `bedwars.html`, `parkour.html`, or `tnt-tag.html`. It must remain excluded from production distribution APKs.
- **Stray Report Artifacts in GUI:** `blockman/gui/ai4-report.md` and `blockman/gui/ai6-report.md` were identified in GUI asset folders and are safely isolated (non-image files).

## Open Risks

1. **Mobile VRAM Limits:** Low-end mobile devices (360x640) with 2GB RAM may experience high GPU memory pressure if all GUI atlases (`21.59 MB`) and textures are loaded simultaneously without texture compression or streaming.
2. **Map Template Bloat:** If reference map templates are accidentally bundled into production builds, total package size will approach the 100 MB ceiling. Build scripts must explicitly exclude `blockman-go-map-template/`.
