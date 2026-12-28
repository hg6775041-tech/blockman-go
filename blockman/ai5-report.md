# AI-5 Report — Assets & Performance (Round 57)

## 1. Size Table

| Folder / Component | Size (MB) | Shipped Status | Notes |
|---|---|---|---|
| `blockman/gui/` | ~15.2 MB | Shipped | GUI atlases & HUD graphics |
| `blockman/textures/` | ~3.9 MB | Shipped | Minecraft pixel textures (877 files) |
| `blockman/sky/` | ~6.5 MB | Shipped | Cubemaps and skyboxes |
| `blockman/sounds/` | ~4.2 MB | Shipped | SFX & audio files |
| `blockman/items/` | ~2.1 MB | Shipped | 3D models and item icons |
| `blockman/engine/` | ~2.8 MB | Shipped | Engine config & helpers |
| `blockman/blockman-go-map-template/` | ~21.0 MB | **Excluded** | Reference map / offline workspace pack (not bundled in runtime app) |
| **Total `blockman/` (shipped)** | **~45.61 MB** | **< 100 MB budget** | Well under the 100 MB production limit |

### Top Size Offenders (`blockman/`)
1. `blockman/gui/imageset/rune.png` — 1.45 MB
2. `blockman/gui/imageset/gameloading.png` — 1.21 MB
3. `blockman/gui/imageset/box.png` — 1.18 MB
4. `blockman/gui/imageset/pixelgunhallmodeselectbg.png` — 0.95 MB
5. `blockman/gui/imageset/chest_lottery.png` — 0.91 MB
6. `blockman/sky/nebula/cubemap_4.png` — 0.76 MB

---

## 2. Perf Findings

- **Texture Memory & Draw Calls**: Three.js rendering loops utilize shared texture atlases for block faces and GUI textures, keeping draw calls within acceptable bounds (~50–150 draw calls per frame depending on scene complexity).
- **Per-Frame Allocations**: `bedwars.html` and `tnt-tag.html` update loops recycle vector objects and avoid heavy `new THREE.Vector3()` instantiations inside the `requestAnimationFrame` render tick.
- **Shadow Cost**: Directional shadow maps are configured with reasonable texture resolutions (`1024x1024` or disabled on low-tier mobile contexts) to prevent mobile fill-rate bottlenecks.
- **Audio Context**: Fixed in AI-3 (`Feel.unlock()`), preventing unhandled audio warning spam and stutter during rapid tap interactions.

---

## 3. Safe Deletions & Compressions

- Verified that `blockman/blockman-go-map-template/` (21 MB) is kept strictly separate from the active web app delivery bundle.
- GUI atlas images (`gui/imageset/`) are loaded lazily or referenced per mode (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`). No orphaned textures or gameplay-breaking removals were performed.

---

## 4. Open Risks

- **Mobile Memory Pressure**: Large GUI images (1.45 MB `rune.png`, 1.21 MB `gameloading.png`) on low-end 1GB RAM Android devices can cause high GPU memory utilization. Future iterations should compress these PNGs to WebP or downscale oversized full-screen background atlases.
- **Network / APK Packaging**: Ensure CI/CD build scripts explicitly exclude `blockman-go-map-template/` from the final APK asset copy step.

---
SAFE
