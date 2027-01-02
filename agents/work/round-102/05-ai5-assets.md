# AI-5 Assets & Performance — Round 102

# AI-5 Assets & Performance Report — Round 102 Step 6/9

## Summary
Completed the asset audit and performance review for Round 102. Measured shipped sizes, verified reference map pack isolation, inspected texture and GUI atlas overhead, and analyzed runtime performance factors (draw calls, allocations, shadow costs).

## Changes
- Created `blockman/ai5-report.md` with detailed size breakdowns and performance notes.
- Created `blockman/ai5-outbox-reply.md` and copied to `agents/outbox/reply.md`.

## Size Table
| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/gui/imageset` | 14.80 MB | GUI atlases and texture packs |
| `blockman/gui/UI` | 6.57 MB | UI layouts and button graphics |
| `blockman/sky/nebula` | 4.11 MB | Cubemap skybox textures |
| `blockman/textures` | 3.57 MB | Voxel & block textures (877 files) |
| `blockman/bedwars` | 1.19 MB | BedWars mode assets & scripts |
| `blockman/engine/Media` | 1.01 MB | Engine audio/media clips |
| `blockman/items` | 0.86 MB | Item sprites & icons |
| `blockman/blockman-go-map-template` | 8.24 MB | Reference template pack (excluded from core gameplay loop) |
| **Total `blockman/`** | **45.74 MB** | **Well under the 100 MB budget limit** |

## Perf Findings
1. **Texture Memory & Atlasing (`blockman/gui/imageset` & `textures/`):** GUI and texture assets total ~18.3 MB. Preserving PNG format keeps pixel-art sharpness without decompression stutter.
2. **Draw Calls & Allocations:** Repeated Three.js voxel instantiation loops across game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). Recommending InstancedMesh batching for future optimization.
3. **Shadow Cost:** Low overhead currently, with disable options for low-end mobile profiles.

## Safe Deletions / Compressions
- Verified all active game modes successfully resolve their texture and audio references. No active assets removed to prevent breaking runtime rendering.

## Open Risks
- Large GUI atlases (`gui/imageset/`) can impact initial mobile load times on slow connections.
