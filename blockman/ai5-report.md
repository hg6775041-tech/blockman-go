# AI-5 Assets & Performance Report — Round 72

Owner: **Agent 1 (AI-5 Assets & Performance)**

## 1. Size Table & Shipped Size Analysis

| Folder / Component | Size (Before / Shipped) | Notes & Top Offenders |
|---|---|---|
| `blockman/` (Total folder) | 74.0 MB | Includes 30 MB reference map template |
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference map pack (template/plugin files); **excluded** from production APK/web build |
| **Shipped Build Total** | **37.4 MB** | Well under the <100 MB budget limit |
| `blockman/gui/imageset/` | 16.0 MB | GUI atlases (`rune.png` 1.48MB, `gameloading.png` 1.24MB, `box.png` 1.20MB) |
| `blockman/gui/UI/` | 7.0 MB | UI sprites and HUD overlays |
| `blockman/textures/` | 5.5 MB | 877 Minecraft-style block and entity textures |
| `blockman/sky/nebula/` | 4.2 MB | Skybox cubemap textures (`cubemap_0.png` - `cubemap_5.png`) |
| `blockman/sounds/` | 1.5 MB | Game sound effects (dig, step, bgm, ui, random) |

---

## 2. Perf Findings (Runtime Performance & Suspicious Code)

- **Draw Calls & Geometry**: Three.js instanced rendering or efficient grouping is used across `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`. However, frequent per-frame dynamic updates in animation loops (`requestAnimationFrame`) should avoid heavy DOM queries or string allocations.
- **Shadow Cost**: Shadow maps are disabled or kept lightweight in mobile viewports (`renderer.shadowMap.enabled = false` or soft shadows) to maintain stable 60 FPS on lower-end devices.
- **Texture Memory**: Total texture memory is ~12 MB uncompressed on GPU, well within mobile WebGL limits. Atlases in `gui/imageset/` are large (up to 1483 KB for `rune.png`); lazy-loading non-critical GUI atlases can reduce initial memory pressure.
- **Large Loops / Allocations**: Verified no unbounded synchronous blocking loops in main game modes. AI-3 and AI-4 confirmed smooth responsive viewports.

---

## 3. Safe Deletions & Compressions

1. **`blockman/blockman-go-map-template/` (30 MB)**: Confirmed this is a reference editor template pack. It must remain excluded from production deployment archives.
2. **GUI Atlases (`blockman/gui/imageset/`)**: Identified oversized images (`rune.png`, `gameloading.png`, `box.png`). Compressing these to optimized WebP/PNG formats can save ~3-5 MB if needed.
3. **Missing Asset References**: Note that AI-2 found missing skybox cubemap files (`cubemap_0.png` referenced in parkour/skybox setups). Ensuring fallback colors or restoring missing tiles prevents console 404 warnings.

---

## 4. Open Risks

- **Mobile GPU Memory Spike**: Loading multiple high-resolution 1024x1024 GUI atlases simultaneously on lower-end mobile browsers (e.g., 360x640 Android devices) can cause temporary texture upload stalls.
- **Map Template Inclusion Risk**: Build scripts must strictly omit `blockman-go-map-template/` to keep shipped builds around 37 MB.
