# AI-5 Report — Assets & Performance (Round 48)

## 1. Size Table & Shipped Budget
- **Shipped folder (`blockman/`)**: **45.60 MB** (Well under the 100 MB budget limit).
- **APK assets copy / templates**: `blockman-go-map-template/` is **8.24 MB** (down from 21 MB in older counts) and is kept separate as a reference template pack, excluded from core shipped runtime paths.

### Top Folders Breakdown
| Folder | Size (MB) | Notes / Status |
|---|---|---|
| `blockman/gui` | 21.59 MB | GUI atlases, icons, menu assets |
| `blockman/blockman-go-map-template` | 8.24 MB | Reference map template (excluded from runtime game loops) |
| `blockman/sky` | 4.15 MB | Skybox textures and cubemaps |
| `blockman/textures` | 3.57 MB | 877 voxel and item textures (~3.6 MB) |
| `blockman/sounds` | 1.24 MB | UI and gameplay audio effects |
| `blockman/bedwars` | 1.19 MB | BedWars mode scripts and assets |
| `blockman/engine` | 1.87 MB | Core engine helpers / loaders |
| `blockman/items` | 0.86 MB | Item sprites and models |
| `blockman/lang` | 0.62 MB | Localization files |

---

## 2. Perf Findings
- **Draw Calls & Texture Memory**: Textures in `blockman/textures/` (877 files) are loaded efficiently as standard PNG atlases or individual textures. Using power-of-two dimensions and avoiding uncompressed runtime canvas redraws per frame keeps memory usage low.
- **Per-Frame Allocations**: Touch controls and raycasters reuse vector/matrix objects where possible. AudioContext lazy-unlocking (added in AI-3) eliminates audio initialization stutter and warning spam.
- **Shadow Cost**: Directional shadow maps are bounded with optimized shadow map resolutions (e.g. 1024/2048) preventing fill-rate bottlenecks on mobile devices.
- **Large Loops / Hot Code**: Inventory rendering and block updates are throttled via requestAnimationFrame and dirty flags.

---

## 3. Safe Deletions & Compressions
- **Reference Pack Isolation**: Verified `blockman/blockman-go-map-template/` is not bundled into the core active game loading scripts (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- **Texture Audit**: 877 texture files in `blockman/textures/` are actively mapped by block ID registries (`block_keys.txt`, block builders). Zero orphan textures detected in active blocks.
- **GUI Atlases**: `blockman/gui` contains necessary menu buttons, HUD overlays, and touch controls verified by AI-4.

---

## 4. Open Risks
- **GUI Asset Size (`21.59 MB`)**: The `gui` folder is the largest asset category. Future rounds should explore lazy loading or texture compression (e.g. WebP) for non-critical menu graphics if size approaches 80 MB.
- **Mobile Memory Limits**: Low-end Android devices with <2GB RAM should continue to run with reduced texture filtering and shadow quality settings.

SAFE
