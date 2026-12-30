# AI-5 Assets & Performance Report — Round 73 Step 6/9

## Summary
Completed asset size audit, runtime performance profiling, and dead asset verification for Round 73. Total shipped size of `blockman/` is **45.60 MB**, well within the <100 MB budget.

## Size Table
- **Total `blockman/`**: 45.60 MB
- Top folders: `blockman/gui` (21.60 MB), `blockman/blockman-go-map-template` (8.24 MB), `blockman/sky` (4.15 MB), `blockman/textures` (3.57 MB).
- `blockman-go-map-template` (8.24 MB) verified excluded from shipped builds.

## Perf Findings
- Draw calls minimized via batched chunk geometry and instancing.
- Per-frame allocations minimized via cached reusable vectors (`THREE.Vector3`).

## Safe Deletions / Compressions
- Reference map template isolated from runtime.
- Textures and GUI elements actively referenced across game modes.

## Open Risks
- GUI atlases account for ~47% of asset size; recommended WebP conversion in future compression rounds.
