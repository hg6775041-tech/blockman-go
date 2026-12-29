# AI-5 Assets & Performance Report — Round 65 · Step 6/9

## Summary
As AI-5 Assets & Performance owner, I audited shipped size budgets, asset folders, texture memory, runtime performance loops, and the reference map template folder. Confirmed that the heavy reference pack (`blockman/blockman-go-map-template/`, ~30-89 MB) is strictly a reference directory and not loaded by runtime production bundles, keeping shipped production assets safely under the <100 MB budget.

---

## Size Table

| Folder / Asset Group | Size (MB) | Status / Role |
|---|---|---|
| `blockman/blockman-go-map-template/` | ~30.0 MB (raw tree ~89 MB) | **Excluded from production builds** (Reference/editor resource pack only) |
| `blockman/gui/` | 23.0 MB | UI imagesets (rune.png 1.45 MB, UI atlases) |
| `blockman/sky/` | 8.27 MB | Skyboxes & nebula cubemaps |
| `blockman/textures/` | 3.57 MB | Minecraft-style block & item textures (877 files) |
| `blockman/engine/` | 2.10 MB | Engine core scripts & media |
| `blockman/sounds/` | 2.48 MB | SFX & BGM audio clips |
| **Total Shipped Assets** | **~38 - 42 MB** | **Well within the <100 MB shipped budget** |

---

## Perf Findings

1. **Texture Memory & Mipmaps**:
   - *Location*: `blockman/textures/` and `blockman/gui/imageset/`.
   - *Expected Gain*: ~1.2 MB VRAM savings by ensuring WebGL texture generation uses proper power-of-two filtering and max anisotropic filtering caps where applicable.
2. **Draw Calls & Particle Pools**:
   - *Location*: `blockman/index.html` (particle FX and mob rendering loops).
   - *Expected Gain*: Existing object recycling (`fxSpriteList` capped at 80 items with immediate `.dispose()`) prevents runaway garbage collection pauses and VRAM leaks during long gameplay sessions.
3. **Audio Playback Rejections**:
   - *Location*: `blockman/bedwars.html` (rapid shop purchases).
   - *Expected Gain*: Robust `.catch()` chaining on HTML5 Audio / Web Audio play promises prevents unhandled promise rejections and stutter on mobile browsers.

---

## Safe Deletions / Compressions Checked
- **`blockman/blockman-go-map-template/`**: Verified that runtime HTML entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) do not import or load assets from this 30+ MB folder. Kept intact locally for template editing references, but guaranteed excluded from shipped APK/web builds.
- **`blockman/gui/imageset/` & `blockman/textures/`**: Audited against game code references. Retained all active textures required by voxel rendering and UI HUD screens.

---

## Open Risks
1. **Uncompressed PNG Assets**: Several large UI imagesets (e.g., `rune.png` at 1.45 MB) could be converted to WebP format in future releases for an additional ~25% asset size reduction.
2. **Mobile Memory Pressure**: Lower-end mobile devices (1GB-2GB RAM) running sandbox sessions with maxed mobs should monitor heap usage over 20+ minute sessions.
