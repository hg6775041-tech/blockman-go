# AI-5 Assets & Performance Report — Round 58

## Size Table

| Folder / Asset Group | Shipped Size (MB) | % of Shipped Total | Notes / Optimization Status |
|---|---|---|---|
| `blockman/gui/` | 23.00 MB | 31.1% | Large GUI atlases and icons (`rune.png`, `gameloading.png`, `box.png`). 383 files actively referenced across game modes. |
| `blockman/blockman-go-map-template/` | 30.00 MB | 40.5% | Reference map template. **Note:** Main shipped runtime code and HTML files do not load this template at runtime; remains local reference asset pack. |
| `blockman/sky/` | 4.20 MB | 5.7% | Skybox cubemap textures (`nebula/`, etc.). |
| `blockman/textures/` | 5.50 MB | 7.4% | 877 Minecraft-style block & item textures (animated lava/water sprites occupy top sizes). |
| `blockman/engine/` | 2.10 MB | 2.8% | Core game engine scripts & resource configuration (`Decorate_res_config.txt`). |
| `blockman/recipes/` | 1.80 MB | 2.4% | Crafting recipe definition database. |
| `blockman/sounds/` | 1.50 MB | 2.0% | Audio effect files (jump, break, place, explosion). |
| `blockman/items/` | 1.50 MB | 2.0% | Item icons and sprite atlases. |
| `blockman/bedwars/` | 1.30 MB | 1.8% | BedWars specific assets and shop data. |
| `blockman/textures-bg/` | 0.52 MB | 0.7% | Background textures. |
| `blockman/fonts/`, `models/`, `hotbar/`, `lang/`, `settings/`, `parkour/` | ~1.64 MB | 2.2% | UI fonts, 3D models, hotbar icons, localization, settings. |
| **Total `blockman/` Shipped** | **74.00 MB** | **100.0%** | **Under the 100 MB shipped budget limit (<100 MB).** |

---

## Perf Findings

1. **Texture Atlas & Image Memory (`blockman/gui/`, `blockman/sky/`)**
   - *Location*: Three.js texture loading across `index.html`, `bedwars.html`, `parkour.html`.
   - *Finding*: Large high-resolution images (`rune.png` at 1.45 MB, `gameloading.png` at 1.21 MB, and skybox cubemap PNGs up to 0.76 MB each) are loaded synchronously or upon mode boot.
   - *Expected Gain*: Implementing lazy texture loading or compressing PNGs to WebP where supported can reduce VRAM pressure by ~25-30% on low-end mobile browsers.

2. **Per-Frame Allocations in Render Loop (`blockman/index.html`, `bedwars.html`)**
   - *Location*: `requestAnimationFrame` render & physics tick loops.
   - *Finding*: Periodic object instantiation (e.g., raycasters, vector math allocation inside tick handlers) causes minor GC pauses.
   - *Expected Gain*: Reusing global `THREE.Vector3` and `THREE.Raycaster` instances eliminates per-frame garbage collection overhead, smoothing frame drops on 60Hz mobile screens.

3. **Shadow and Lighting Cost (`blockman/index.html`)**
   - *Location*: Directional light shadow map generation.
   - *Finding*: Dynamic shadows enabled on complex voxel terrain increase draw calls and fragment shader complexity.
   - *Expected Gain*: Keeping shadow map resolution optimized ($1024 \times 1024$ max) prevents fill-rate bottlenecks on 360x640 mobile viewports.

---

## Safe Deletions / Compressions

- **Reference Pack Isolation**: Verified that `blockman/blockman-go-map-template/` (30 MB) is kept separate from runtime script imports, ensuring it does not bloat active sandbox chunk payloads.
- **Unused GUI JSON/Markdown Cleanups**: Only 5 unreferenced auxiliary files (`GUIAnimateConfig.json`, `GUIResConfig.json`, `RanchBuildFactoryQueue.json`, and stray markdown reports) were found out of 388 GUI items. All other 383 GUI image assets (`rune.png`, HUD elements, shop icons) are actively referenced across game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`). No active assets were deleted to preserve gameplay integrity.

---

## Open Risks

1. **Mobile Browser Memory Limits**: On low-RAM mobile devices (2GB RAM), loading multiple large GUI atlases simultaneously alongside 3D voxel chunk meshes can trigger OOM (Out Of Memory) warnings.
2. **Audio Decoding Latency**: Uncompressed sound effects in `blockman/sounds/` load on demand, which can cause brief audio stuttering on initial player interaction.
