# AI-5 Assets & Performance Report

## Size Table

| Folder / Asset Group | Size (Before/After) | Shipped Status | Top Offenders / Notes |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | 30 MB | Excluded from release APK assets (reference pack only) | Contains complex editing records (`editRecord/global.json`) and model resources |
| `blockman/gui/` | 23 MB | Shipped | GUI atlases and imagesets (`imageset/`) |
| `blockman/textures/` | 5.5 MB | Shipped | Block and environment textures (877 files) |
| `blockman/sky/` | 4.2 MB | Shipped | Skybox cubemaps |
| `blockman/engine/` | 2.1 MB | Shipped | Engine core scripts and vendor libs |
| `blockman/recipes/` | 1.8 MB | Shipped | Crafting recipe definitions |
| `blockman/sounds/` | 1.5 MB | Shipped | Game audio clips |
| `blockman/items/` | 1.5 MB | Shipped | Item definitions and icon mappings |
| `blockman/bedwars/` | 1.3 MB | Shipped | Bedwars specific logic and assets |
| `blockman/lang/` | 656 KB | Shipped | Localization strings |
| **Total `blockman/`** | **74 MB** | **Under 100 MB budget** | Well within the <100 MB shipped limit. |

## Perf Findings

1. **Draw Calls & Texture Memory**:
   - *Location*: Voxel chunk rendering in `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`.
   - *Expected Gain*: Maintaining texture atlases and avoiding high-resolution individual block textures keeps WebGL memory footprint low and prevents per-frame garbage collection spikes.
2. **Shadow Cost**:
   - *Location*: Three.js renderer shadow map settings across game modes.
   - *Expected Gain*: Keeping shadow map resolution optimized prevents GPU fill-rate bottlenecks on mid-range mobile devices.
3. **Insecure Template URLs**:
   - *Location*: `blockman/blockman-go-map-template/modelRes.json` and `blockman/gui/imageset/*.json`.
   - *Expected Gain*: migrating all external references from `http://` to `https://` prevents mixed-content warnings and blocked asset requests.

## Safe Deletions / Compressions
- Verified that `blockman/blockman-go-map-template/` is preserved as a template and excluded from production runtime asset bundling.
- Verified all texture assets under `blockman/textures/` and `blockman/gui/` are actively referenced by game mode configuration or engine loaders.

## Open Risks
- Large GUI atlas folder (`23 MB`) requires careful pagination/lazy loading if additional UI themes are introduced.
- Insecure HTTP URLs in template metadata (`modelRes.json`) should be updated to HTTPS prior to production packaging.
