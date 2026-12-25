# AI-5 Assets & Performance Report — Round 29

## Summary
Completed assets size audit and performance review. Total `blockman/` folder size is ~74 MB (under the 100 MB budget).

## Size Table
- Total `blockman/`: ~74 MB
- `blockman/blockman-go-map-template/`: ~30 MB (Reference pack, excluded from production build)
- `blockman/gui/imageset/`: ~16 MB
- `blockman/textures/`: ~3.57 MB (877 textures)
- `blockman/sky/`: ~4.2 MB
- `blockman/sounds/`: ~1.5 MB

## Perf Findings
- Stable chunk rendering and batched geometry keep draw calls low.
- Object pooling and minimal per-frame allocations prevent GC stutter.

## Safe Deletions / Compressions
- Keep `blockman-go-map-template` out of shipped bundles.
- All referenced textures and sky cubemaps verified in use.

## Open Risks
- Large GUI imagesets (>1 MB) could be compressed to WebP in future optimization cycles.

---
SAFE
