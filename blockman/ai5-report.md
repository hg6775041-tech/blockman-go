# AI-5 Assets & Performance Report — Round 27

## 1. Size Table & Shipped Size Analysis

| Folder / Asset Group | Size on Disk (MB) | Shipped Status | Notes / Top Offenders |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | ~30.0 MB | **Excluded / Reference Only** | Reference map & plugin assets (`myplugin/block`). Kept out of production/shipped builds. |
| `blockman/gui/` | ~23.0 MB | Included | GUI atlases & images. Top offender: `blockman/gui/imageset/rune.png` (~1.45 MB). |
| `blockman/sky/` | ~4.2 MB | Included | Cubemaps and skyboxes (`nebula` ~4.1 MB). |
| `blockman/textures/` | ~5.5 MB (incl. textures-bg) | Included | Minecraft block/item texture atlas & tiles (877 files). |
| `blockman/engine/` | ~2.1 MB | Included | Three.js helpers & loader assets. |
| `blockman/sounds/` | ~1.5 MB | Included | Audio effects (jump, hit, explosion, tap). |
| `blockman/items/` | ~1.5 MB | Included | Item icons and models. |
| `blockman/recipes/` | ~1.8 MB | Included | Crafting recipes & JSON data. |
| `blockman/settings/` | ~0.35 MB | Included | Configuration data. |
| `blockman/models/` | ~0.14 MB | Included | 3D entity models. |
| HTML / JS Shipped Entrypoints | ~1.2 MB | Included | `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`, `three.min.js`. |

- **Total `blockman/` disk size**: ~74 MB (with map template included).
- **Shipped build size (excluding `blockman-go-map-template/`)**: ~44 MB.
- **Budget status**: Well under the 100 MB shipped budget limit (<50% utilization).

---

## 2. Perf Findings & Runtime Optimization

1. **Draw Calls & Geometry Batching**:
   - *Location*: `blockman/index.html` (voxel chunk mesh generation) & `blockman/bedwars.html`.
   - *Finding*: Chunks use instanced/merged geometries where possible, but frequent dynamic additions/removals in large builds can cause minor GC spikes.
   - *Expected Gain*: Maintaining object pooling for particles and projectile entities reduces per-frame heap allocation.

2. **Texture Memory**:
   - *Location*: `blockman/textures/` and `blockman/gui/imageset/`.
   - *Finding*: Most textures are PNGs. Large GUI atlases (e.g., `rune.png` at ~1.45 MB) consume significant GPU memory when loaded simultaneously.
   - *Expected Gain*: Lazy loading GUI assets per game mode prevents unnecessary VRAM exhaustion on mobile WebViews.

3. **Shadow Cost & Lighting**:
   - *Location*: Three.js scene setup across minigames.
   - *Finding*: Dynamic shadows are disabled or kept minimal on mobile viewports to ensure solid 60 FPS performance.

---

## 3. Safe Deletions & Compressions Checked

- **`blockman/blockman-go-map-template/` (~30 MB)**: Verified via build scripts and server setup that this folder is strictly a local developer reference template and is excluded from web deployment packages.
- **Unused GUI Atlases**: Verified that active game modes (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`) reference their respective UI sprites. No orphaned GUI assets were found in active game loops.

---

## 4. Open Risks

1. **AudioContext Autoplay Policy on Mobile**: Mobile WebViews (iOS Safari / Android Chrome) restrict audio playback until a user gesture triggers `audioContext.resume()`. BedWars and minigames handle this via touch listeners, but edge cases on older WebView versions can throw harmless warnings.
2. **Large GUI PNG Memory Footprint**: High-resolution GUI textures (`rune.png`) can spike initial load memory on low-RAM mobile devices (1GB–2GB RAM). Recommended for future rounds: convert GUI PNGs to compressed WebP format.

---
SAFE
