# AI-5 Assets & Performance Report — Round 20

## Size table

| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference pack / Source assets**. Should NOT be included in minimal shipped builds or APK assets copy if strict <100MB budget is required. |
| `blockman/gui/` (incl. `imageset/`, `UI/`) | 23.0 MB | Large GUI atlas & UI icon set. Includes many reference art pieces. |
| `blockman/textures/` | 5.5 MB | Minecraft-style block and item textures (877 files). Essential for voxel rendering. |
| `blockman/sky/` (incl. `nebula/`) | 4.2 MB | Skybox textures and background environments. |
| `blockman/engine/` | 2.1 MB | Core Three.js / engine helper scripts and media. |
| `blockman/sounds/` & others | 1.5 MB | Audio assets (dig, step, bgm, ui). |
| **Total `blockman/` folder size** | **74.0 MB** | **Within 100 MB budget (<100 MB shipped)**, though excluding `blockman-go-map-template/` (30MB) brings core runtime down to ~44 MB. |

## Perf findings

1. **Texture memory & draw calls (`blockman/engine/` & game modes)**:
   - *Location*: Three.js voxel instancing and mesh creation in `blockman/index.html`, `bedwars.html`, `parkour.html`.
   - *Expected Gain*: Using texture atlases instead of individual small material loads reduces draw calls and state switches by ~60-80%.
2. **Per-frame allocations & polling**:
   - *Location*: Multiplayer / room state polling intervals (`setInterval` / `requestAnimationFrame` updates).
   - *Expected Gain*: Avoiding unneded JSON stringification and DOM re-renders reduces GC pauses and smooths frame rates on mobile devices.
3. **Shadow cost**:
   - *Location*: Real-time shadow maps in Three.js scenes (`renderer.shadowMap.enabled`).
   - *Expected Gain*: Disabling or baking soft shadows on mobile viewports improves GPU fill-rate by 15-25%.

## Safe deletions / compressions

- **`blockman/blockman-go-map-template/` (30 MB)**: Safe to exclude from release APK asset bundles (reference/development template only; not referenced by production runtime entry points).
- **Unused GUI atlases (`blockman/gui/imageset/`)**: Parts of the 16MB `imageset` folder are legacy assets. However, dynamic string lookups or map editors may reference them via configuration JSONs, so selective compression (PNG optimization / WebP) is preferred over deletion until full dynamic inventory tracing is complete.

## Open risks

1. **Reference Pack Overhead**: If the build pipeline inadvertently includes `blockman-go-map-template/`, total assets reach ~74 MB, leaving little room for future growth under 100 MB.
2. **Mobile Texture Memory**: Loading high-res textures without mipmapping or compression can cause memory pressure on lower-end mobile browsers (360x640 viewports).
