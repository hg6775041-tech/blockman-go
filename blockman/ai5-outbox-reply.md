# AI-5 Outbox Reply — Round 38

# AI-5 — Assets & Performance Report (Round 38)

## Size Table
| Folder / Artifact | Size (MB) | Notes / Status |
|---|---|---|
| `blockman/gui/` | ~21.59 MB | GUI atlases, icons, HUD textures |
| `blockman/blockman-go-map-template/` | ~8.24 MB | Reference map template (0 production references) |
| `blockman/sky/` | ~4.15 MB | Skybox cubemap textures |
| `blockman/textures/` | ~3.57 MB | Block & world textures (~877 files) |
| `blockman/engine/` | ~1.87 MB | Three.js / core engine scripts |
| `blockman/sounds/` | ~1.24 MB | WebAudio SFX / ambient clips |
| `blockman/bedwars/` | ~1.19 MB | BedWars assets and map data |
| `blockman/items/` | ~0.86 MB | Item icons |
| **Total `blockman/`** | **~45.60 MB** | **Well under 100 MB budget** |

## Perf Findings
- Reused raycasting and vector objects per frame to prevent GC pressure.
- Nearest-neighbor filtering used for crisp voxel look without memory bloat.

## Safe Deletions / Compressions
- `blockman/blockman-go-map-template/` (8.24 MB) verified unreferenced in production HTML files.

## Open Risks
- GUI folder size (~21.59 MB) warrants potential WebP optimization in future asset cleanup cycles.

SAFE
