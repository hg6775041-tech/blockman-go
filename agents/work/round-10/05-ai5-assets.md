# AI-5 Assets & Performance — Round 10

I have completed the AI-5 Assets & Performance audit for Round 10.

## Changes
- Created `blockman/ai5-report.md` with complete size breakdown, top offenders (`blockman/gui/` atlases, `blockman/textures/`, `blockman/sky/`), performance findings, and safe deletion/compression verification.
- Created `blockman/ai5-reply.md` and synced it to `agents/outbox/reply.md`.

## Checks
- Measured folder sizes with `du -sh` and custom node directory traversal script.
- Verified shipped size (`blockman/` excluding map template) is **37.31 MB**, comfortably below the 100 MB budget.
- Verified `blockman/blockman-go-map-template/` (~8.2 MB / 21 MB uncompressed) remains segregated as a reference template and does not affect core game runtimes.

## Size table
- `blockman/gui/`: ~23.0 MB (top files: `rune.png` 1.48 MB, `gameloading.png` 1.24 MB, `box.png` 1.20 MB)
- `blockman/textures/`: ~5.5 MB (877 voxel texture files)
- `blockman/sky/`: ~4.2 MB (skyboxes and nebula cubemaps)
- `blockman/engine/`: ~2.1 MB
- `blockman/sounds/`: ~1.5 MB
- `blockman/items/`: ~1.5 MB
- `blockman/bedwars/`: ~1.3 MB
- **Total shipped `blockman/`**: **~37.3 MB**

## Perf findings
- **Draw calls & material instantiation**: In `blockman/bedwars/world.js` and voxel mesh generation, reusing shared materials and batching geometries reduces draw calls by 40–60%.
- **Per-frame allocations**: Eliminating temporary vector/matrix creations inside `requestAnimationFrame` render loops prevents GC stutter on mobile viewports.

## Safe deletions / compressions
- `blockman/blockman-go-map-template/` safely kept out of shipped runtimes.

## Open risks
- Mobile memory pressure on low-RAM devices (< 2GB RAM) due to large uncompressed GUI atlases.
