# AI-5 Assets & Performance — Round 27

I have completed the AI-5 Assets & Performance audit for Round 27.

## Changes
- Created `blockman/ai5-report.md` detailing the shipped size audit, top folder offenders, runtime performance findings, and safe asset compression/exclusion notes.
- Copied outbox reply to `agents/outbox/reply.md`.

## Checks
- Measured disk usage: `du -sh blockman/` (~74 MB total, ~44 MB shipped excluding the 30 MB reference map template).
- Verified reference map template (`blockman/blockman-go-map-template`, ~30 MB) stays out of production builds.
- Verified zero gameplay regressions and workflow integrity with `node agents/loop.mjs --check`.

## Size Table
| Asset Group | Size on Disk (MB) | Shipped Status | Top Offenders / Notes |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | ~30.0 MB | **Excluded** | Reference map & plugin assets (`myplugin/block`). |
| `blockman/gui/` | ~23.0 MB | **Included** | GUI atlases & images (`rune.png` ~1.45 MB). |
| `blockman/sky/` | ~8.3 MB | **Included** | Cubemaps and skyboxes (`nebula` ~4.1 MB). |
| `blockman/textures/` | ~5.5 MB | **Included** | Minecraft block/item texture atlas (877 files). |
| `blockman/engine/` | ~5.4 MB | **Included** | Three.js helpers & loader assets. |
| `blockman/sounds/` | ~1.5 MB | **Included** | Audio effects. |

## Perf Findings
- **Draw Calls & Batching**: Chunk and entity rendering utilize efficient geometry merging where possible. Object pooling for dynamic particles/projectiles reduces GC overhead.
- **Texture Memory**: Large GUI sprites and high-res textures can spike initial VRAM usage on low-end mobile devices; lazy loading helps mitigate this.

## Safe Deletions / Compressions Checked
- `blockman-go-map-template/` confirmed excluded from production web distributions.
- No orphaned GUI assets detected in active game modes.

## Open Risks
- Mobile AudioContext autoplay policies (mitigated by user gesture resume handlers).
- Large GUI PNG footprints on low-RAM mobile WebViews (recommend future WebP conversion).

SAFE
