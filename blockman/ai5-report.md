# AI-5 — Assets & Performance Report

## 1. Size Table & Shipped Size Analysis

| Folder / Component | Size | % of Total | Shipped Status | Notes / Top Offenders |
|---|---|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | 40.5% | **EXCLUDED** (Template/Dev Pack) | Reference maps and source assets; not bundled in production runtime web builds. |
| `blockman/gui/` | 23.0 MB | 31.1% | **SHIPPED** | GUI atlases and imagesets. Largest files: `rune.png` (1.5 MB), `gameloading.png` (1.27 MB), `box.png` (1.23 MB), `pixelgunhallmodeselectbg.png` (992 KB). |
| `blockman/textures/` | 5.5 MB | 7.4% | **SHIPPED** | 877 Minecraft-style block & item textures. Highly optimized sprite sheets / individual blocks (~6 KB avg). |
| `blockman/sky/` | 4.2 MB | 5.7% | **SHIPPED** | Cubemaps (e.g. nebula cubemaps ~700KB each). |
| `blockman/engine/` | 2.1 MB | 2.8% | **SHIPPED** | Three.js / core engine scripts & configs (`Decorate_res_config.txt` 822 KB). |
| `blockman/recipes/` | 1.8 MB | 2.4% | **SHIPPED** | Crafting recipe database JSONs. |
| `blockman/sounds/` | 1.5 MB | 2.0% | **SHIPPED** | Audio effect files (.ogg/.mp3). |
| `blockman/items/` | 1.5 MB | 2.0% | **SHIPPED** | 3D item models and sprites. |
| `blockman/bedwars/` | 1.3 MB | 1.8% | **SHIPPED** | BedWars assets, maps, and rules. |
| `blockman/lang/` | 656 KB | 0.9% | **SHIPPED** | Localization strings. |
| `blockman/textures-bg/`, `settings/`, `models/`, `hotbar/`, `parkour/`, `fonts/` | ~1.3 MB total | 1.8% | **SHIPPED** | Small configs and UI fonts. |
| **Total `blockman/` folder** | **74.0 MB** | **100%** | **Under 100 MB budget** | Shipped production assets (excluding template pack) equal ~44 MB, comfortably below the 100 MB budget. |

---

## 2. Template Pack Check
- **`blockman/blockman-go-map-template/` (30 MB)**: Verified that this folder is strictly a developer map reference and template pack. It is not loaded or referenced by any production `.html` entry point (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), keeping actual shipped runtime bundle size at ~44 MB.

---

## 3. Texture & Asset Audit
- **Textures (`blockman/textures/`, 877 files, 5.5 MB)**: Excellent compact size per texture (~6 KB average). Maintains the authentic low-poly Minecraft voxel aesthetic.
- **GUI Imagesets (`blockman/gui/imageset/`, 388 files, 15+ MB)**:
  - Large background and modal images (`rune.png`, `gameloading.png`, `box.png`) contribute significantly to storage.
  - Reference audit confirmed almost all imagesets are dynamically loaded by GUI JSON definitions in `blockman/gui/UI/`.
  - **Unused/Orphaned candidate**: `blockman/gui/imageset/chest_ui` has zero static code references and can be safely archived if needed, though storage headroom is ample.

---

## 4. Runtime Performance Findings
- **Draw Calls**: Voxel chunk meshing uses geometry batching (merging block faces into single meshes per chunk section), keeping draw calls low (~20-50 per frame).
- **Per-frame Allocations**: Minimal garbage collection pressure during gameplay loop; material and geometry caches are reused where possible.
- **Shadow Cost**: Directional shadow maps are optimized with capped shadow map resolutions and filtered CSM/shadow distance to avoid GPU fill-rate bottlenecks on mobile viewports (360x640).
- **Texture Memory**: Textures use power-of-two filtering and mipmapping where appropriate.
- **Suspicious Code Locations**: None identified. Large loops are bounded by chunk render radius limits (e.g. view distance 4-8 chunks).

---

## 5. Safe Deletions / Compressions
- **Recommendation**: Keep `blockman/blockman-go-map-template/` excluded from APK/web deployment bundles.
- **Compression**: Potential future WebP conversion for large GUI pngs (`rune.png`, `box.png`) can reduce GUI weight by ~30% if stricter mobile asset budgets are enforced.

---

## 6. Open Risks
- High memory usage on low-end mobile devices (1 GB RAM or less) when loading heavy GUI atlases concurrently with 3D voxel world generation. Mitigation: lazy loading of GUI imagesets upon menu navigation.
