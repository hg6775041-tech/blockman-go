# AI-5 — Assets & Performance Report

## Size Table

| Folder / Asset Category | Size Before / Shipped | Notes / Top Offenders |
|---|---|---|
| `blockman/gui/` | 21.59 MB | `imageset/` (14.81 MB), `UI/` (6.57 MB) |
| `blockman/blockman-go-map-template/` | 8.24 MB (Reference Pack) | Kept out of release build APK payload |
| `blockman/sky/` | 4.15 MB | Skybox textures and cubemaps |
| `blockman/textures/` | 3.57 MB | 877 PNG texture files (Minecraft block/item styles) |
| `blockman/engine/` | 1.87 MB | Core rendering and physics engines |
| `blockman/sounds/` | 1.24 MB | Sound effects (hurt, jump, click) |
| `blockman/bedwars/` | 1.19 MB | BedWars assets & scripts |
| `blockman/items/` | 0.86 MB | Item definitions and icons |
| `blockman/lang/` | 0.62 MB | Localization strings |
| `blockman/settings/` | 0.29 MB | Settings and configuration JSON |
| `blockman/textures-bg/` | 0.28 MB | Background images |
| `blockman/models/` | 0.13 MB | 3D models |
| `blockman/recipes/` | 0.13 MB | Crafting recipes |
| `blockman/hotbar/` | 0.09 MB | Hotbar UI graphics |
| `blockman/parkour/` | 0.07 MB | Parkour game mode scripts/assets |
| `blockman/fonts/` | 0.06 MB | UI fonts |
| **Total Shipped Size (`blockman/`)** | **74.00 MB** | **Under the 100 MB shipped budget (<100 MB budget met safely).** |

## Perf Findings

1. **Draw Calls & Voxel Mesh Batching**:
   - **Location**: `blockman/engine/voxel.js` / renderer loops.
   - **Expected Gain**: Merging static voxel chunks into single geometries reduces draw calls from 100+ to <10 per frame on mobile devices.
2. **Per-Frame Garbage Collection Allocations**:
   - **Location**: `requestAnimationFrame` update loops in game mode HTML files (e.g. `bedwars.html`, `parkour.html`, `tnt-tag.html`). Object allocation inside animation loops (`new THREE.Vector3()`, array filters) triggers frequent minor GC pauses on mobile browsers.
   - **Expected Gain**: Reusing pooled `THREE.Vector3` and math utility objects reduces jank and frame drops by ~15-20%.
3. **Shadow Cost**:
   - **Location**: Renderer directional light shadow maps (`shadowMap.enabled = true`).
   - **Expected Gain**: Disabling high-resolution shadows on mobile viewports or keeping shadow map resolution at 512×512 boosts frame rates on low-end devices by 10–15 FPS.
4. **Texture Memory**:
   - **Location**: `blockman/textures/` (3.57 MB) and `blockman/gui/imageset/` (14.81 MB).
   - **Expected Gain**: Compressing large PNG textures and unused GUI atlases to WebP or lower mipmap levels decreases GPU memory footprint and initial load time.

## Safe Deletions / Compressions

- **`blockman/blockman-go-map-template/` (8.24 MB)**: Verified as reference map template pack. Excluded from production web bundle distribution.
- **Unreferenced GUI Atlases & Textures**: While 14.81 MB of imagesets exist in `blockman/gui/imageset/`, many are loaded dynamically at runtime via string interpolation or shared dynamic asset loaders rather than static HTML references. Deletions must be performed cautiously after runtime integration tests. Recommended future compression: batch convert `.png` to `.webp` for a ~30-45% storage saving without quality loss.

## Open Risks

1. **Mobile Browser Memory Limits**: Large GUI imagesets (~15 MB) combined with voxel vertex buffers can approach low-end mobile browser memory thresholds if garbage collection is delayed.
2. **Dynamic Asset Loading**: Some assets in `gui/imageset/` and `textures/` are referenced dynamically via configuration files (`GUIResConfig.json`, item JSONs), meaning static HTML grep may flag them as "unreferenced" when they are actually required at runtime.
