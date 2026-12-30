# AI-5 — Assets & Performance Report

## Size Table
- **Total `blockman/` folder size**: 74 MB (including 30 MB `blockman-go-map-template/` reference pack).
- **Shipped runtime assets**: ~44 MB (comfortably under the <100 MB budget).
- **Top offenders**:
  1. `blockman/blockman-go-map-template/` (30 MB) — Excluded from shipped runtime builds.
  2. `blockman/gui/` (23 MB total, imagesets like `rune.png` 1.5 MB, `gameloading.png` 1.27 MB, `box.png` 1.23 MB).
  3. `blockman/textures/` (5.5 MB, 877 files, ~6 KB avg).
  4. `blockman/sky/` (4.2 MB, high-res nebula cubemaps).

## Perf Findings
- **Draw Calls**: Chunk batching keeps draw calls low (~20–50 per frame).
- **Memory**: GUI atlases occupy a large share of texture memory on mobile viewports; lazy loading recommended.
- **Loops / Allocations**: Bounded chunk generation distance (4–8 chunks); minimal per-frame garbage collection pressure.

## Safe Deletions / Compressions
- Keep `blockman/blockman-go-map-template/` out of shipped APK/web bundles.
- Optional WebP conversion for large GUI PNGs (`rune.png`, `box.png`, `gameloading.png`) if further size reduction is required.

## Open Risks
- Low-end mobile devices (1 GB RAM) could experience memory spikes if multiple high-res GUI imagesets load simultaneously.
