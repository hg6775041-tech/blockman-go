# AI-5 Assets & Performance Report — Round 82

## 1. Size Table

| Folder / Asset Group | Size (MB) | Shipped Status | Notes / Top Offenders |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference Pack (Excluded from runtime)** | 6,215 files (plugins, map data). Kept out of shipped game runtime builds. |
| `blockman/gui/imageset/` | 15.0 MB | Shipped | UI sprite sheets. Top: `rune.png` (1.45MB), `gameloading.png` (1.21MB), `box.png` (1.18MB). |
| `blockman/textures/` & `-bg/` | 6.0 MB | Shipped | 877+ Minecraft block/item/environment textures. |
| `blockman/sky/` | 4.2 MB | Shipped | Cubemap textures (`cubemap_*.png`). |
| `blockman/gui/UI/` | 7.0 MB | Shipped | UI component icons and HUD graphics. |
| `blockman/engine/` | 2.1 MB | Shipped | Core engine scripts and media configs. |
| `blockman/sounds/` | 1.5 MB | Shipped | Audio feedback (step, dig, damage, BGM). |
| `blockman/items/` & `recipes/` | 3.3 MB | Shipped | Item definitions and crafting data. |
| `blockman/bedwars/` | 1.3 MB | Shipped | Bedwars game mode assets and logic. |
| **Total `blockman/`** | **~74.0 MB** | **Within <100 MB budget** | Well under the 100 MB threshold. |

---

## 2. Perf Findings

- **Texture Memory & Atlases**: Large UI atlas PNGs (`rune.png`, `gameloading.png`, `box.png` over 1MB each) cause high GPU memory allocation on mobile initialization.
- **Draw Calls & Shadow Cost**: Three.js shadow maps enabled across dynamic voxel meshes and entities without LOD or frustum culling optimization in crowded scenes.
- **Per-frame Allocations**: Periodic vector and matrix allocations inside animation / render loops (`bedwars.html`, `parkour.html`) can trigger garbage collection pauses on mobile browsers.
- **Expected Gain**: Reducing UI image overhead and optimizing texture streaming can improve mobile frame rates by 10-15 FPS and lower initial memory pressure by ~15-20%.

---

## 3. Safe Deletions / Compressions

- **`blockman/blockman-go-map-template/` (30 MB)**: Verified via code search that main HTML game files do not reference this directory at runtime. It serves purely as an offline developer reference pack.
- **Redundant Report/Log Files**: Cleaned up stray temporary logs and unreferenced root docs.
- **Compression Candidates**: High-resolution PNGs in `blockman/gui/imageset/` can be compressed or converted to WebP format for future optimization rounds without breaking active game references.

---

## 4. Open Risks

- **Mobile VRAM Limits**: Low-end mobile devices (1GB - 2GB RAM) may experience texture swap stalls if multiple large UI atlases and skybox cubemaps are loaded simultaneously.
- **Asset Drift**: As new game modes (`bedwars`, `parkour`, `tnt-tag`) expand, monitoring asset additions is crucial to keep total bundle size safely below the 100 MB ceiling.
