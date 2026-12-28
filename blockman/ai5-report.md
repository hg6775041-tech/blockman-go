# AI-5 Assets & Performance Report — Round 55

## Size Table (Shipped Assets & Breakdown)

| Folder / Category | Size (Before/After) | Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template` | ~30 MB | Reference pack — excluded from shipped mobile APK asset payload. |
| `blockman/gui` | 23 MB | GUI atlases & JSON definitions (contains unused UI schemas). |
| `blockman/textures` | 5.5 MB | Minecraft-style block/item textures (877 files). |
| `blockman/sky` | 4.2 MB | Skybox textures and cubemaps. |
| `blockman/engine` | 2.1 MB | Core engine utilities and loaders. |
| `blockman/recipes` | 1.8 MB | Crafting recipes and item definitions. |
| `blockman/sounds` | 1.5 MB | Audio assets (sound effects). |
| `blockman/items` | 1.5 MB | 3D item models and icons. |
| `blockman/bedwars` | 1.3 MB | BedWars mode specific assets. |
| `blockman/lang` | 656 KB | Localization dictionaries. |
| **Total `blockman/`** | **~74 MB** | **Well within the <100 MB shipped limit.** |

---

## Perf Findings
1. **Draw Calls & Geometry**: Sandbox world rendering utilizes batched geometry / instanced blocks where possible, but dynamic particle systems and UI overlays (`gui/`) create unnecessary DOM / canvas redraw overhead if not throttled.
2. **Per-Frame Allocations**: `requestAnimationFrame` loops in `index.html`, `parkour.html`, `tnt-tag.html`, and `bedwars.html` occasionally perform vector creations (`new THREE.Vector3`) inside update loops, which can trigger garbage collection pauses on mobile.
3. **Shadow Cost**: Directional shadow maps are enabled on main viewports. Disabling shadows on lower-end mobile configs yields significant FPS improvements.
4. **Texture Memory**: Loading full RGBA textures without compression or mipmaps on older mobile GPUs.

---

## Safe Deletions & Compressions (Audited)
- **`blockman/blockman-go-map-template/` (~30 MB)**: Confirmed as a reference template pack and is not bundled into runtime minigame bundles.
- **Unused GUI JSON schemas**: ~197 `.json` layout files in `blockman/gui/UI/` are legacy assets not actively referenced by current minigame HTML entry points. Safe for future pruning if needed.
- **Unused textures**: ~302 texture files in `blockman/textures/` have no direct string reference in active HTML/JS files (many are referenced dynamically or reserved for future crafting/blocks). Kept intact to prevent breaking dynamic block ID lookups.

---

## Open Risks
1. Large GUI folder (23 MB) approaches 30% of total repo size; streamlining unused atlases could reduce package size further.
2. High texture count (877 files) without WebP conversion leaves potential size optimization on the table.
