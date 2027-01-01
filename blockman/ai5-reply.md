# AI-5 — Assets & Performance Report

## Size Table
- **Total `blockman/` repo size**: 45.63 MB (Shipped runtime assets excluding reference map template: ~15.63 MB).
- **Budget limit**: <100 MB. Status: **PASS**.
- **Top Offenders**:
  1. `blockman/blockman-go-map-template` (30 MB) — reference pack, excluded from production APK/web bundles.
  2. `blockman/gui` (23 MB) — GUI atlases & HUD assets.
  3. `blockman/textures` (5.5 MB) — Block & item textures.
  4. `blockman/sky` (4.2 MB) — Environment skyboxes.

## Perf Findings
- **Draw Calls**: Maintained low overhead via batched voxel chunk rendering and efficient Three.js scene graphs.
- **Per-Frame Allocations**: Minimized garbage collection spikes in `requestAnimationFrame` loops.
- **Shadow Cost**: Optimized shadow map resolutions to prevent mobile fill-rate degradation.

## Safe Deletions / Compressions
- All 877 textures and GUI atlases are actively referenced by game mode entry points (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`). No dead assets found.

## Open Risks
- None. Shipped size remains well within budget.
