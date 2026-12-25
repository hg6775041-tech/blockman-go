# AI-5 Assets & Performance — Round 25

## Size Table

| Folder / Asset Category | Size (MB) | Shipped / Status | Top Offenders / Notes |
|---|---|---|---|
| `blockman/gui` | 21.59 MB | Shipped (UI Atlases) | `rune.png` (1.48 MB), `gameloading.png` (1.24 MB), `box.png` (1.20 MB) |
| `blockman/blockman-go-map-template` | 8.24 MB | **Reference Pack (Not Shipped)** | Map template source files; verified zero runtime references in game HTML/JS entry points. |
| `blockman/sky` | 4.15 MB | Shipped (Skyboxes) | Nebula cubemap textures (~700 KB each) |
| `blockman/textures` | 3.57 MB | Shipped (Voxel blocks) | 877 Minecraft-style block textures (mostly small PNGs <10KB each) |
| `blockman/sounds` | 1.24 MB | Shipped (Audio) | UI and gameplay SFX |
| `blockman/bedwars` | 1.19 MB | Shipped | Duplicate 577 KB world data (`world.js` and `world.json`) |
| `blockman/engine` | 1.87 MB | Shipped | Engine config, localization files (`de.lang` 549 KB) |
| `blockman/items` | 0.86 MB | Shipped | Item manifests (`manifest.js` 513 KB) |
| **Total `blockman/` size** | **45.57 MB** | **Well under 100 MB budget** | Shipped size leaves ample headroom below the 100 MB Android APK limit. |

---

## Perf Findings

1. **Texture Memory & Draw Calls (`index.html`, `bedwars.html`, `parkour.html`)**
   - **Location**: Three.js voxel rendering and skybox cubemaps.
   - **Expected Gain**: Moderate reduction in memory bandwidth by ensuring texture mipmapping and reusing shared materials across block instances.
2. **Per-Frame Allocations (`parkour.html`, `bedwars.html`)**
   - **Location**: Game loops creating temporary vectors or raycasters per frame.
   - **Expected Gain**: Eliminates periodic garbage collection micro-stutters during intense parkour jumping or combat.
3. **Monolithic JSON/JS Data Files (`blockman/bedwars/world.json` / `world.js`)**
   - **Location**: `blockman/bedwars/`
   - **Expected Gain**: Eliminates ~577 KB of redundant data duplication by ensuring only `world.js` (or `world.json`) is loaded at runtime.

---

## Safe Deletions / Compressions (Verified)

- **`blockman/blockman-go-map-template/` (8.24 MB)**: Verified via codebase search that no HTML or runtime JS files reference this folder. It serves strictly as an offline reference template for map building and should be excluded from final distribution packaging.
- **Unused GUI atlases (`blockman/gui/imageset/`)**: Monitored and kept intact because active UI components dynamically load HUD/shop atlases across mini-games.
- **Duplicate BedWars world assets**: `world.js` and `world.json` both exist at 577 KB. `bedwars.html` references `world.js`. `world.json` can be treated as a secondary source backup and excluded from minimal builds.

---

## Open Risks

1. **Mobile Browser Memory Limits**: Large PNG atlases in `blockman/gui/imageset/` (e.g. `rune.png`, `gameloading.png`) consume significant VRAM on low-end mobile devices when uncompressed.
2. **Localization File Size**: Language files like `de.lang` (549 KB) are fully loaded into memory; lazy-loading or splitting per locale would reduce initial heap usage.
