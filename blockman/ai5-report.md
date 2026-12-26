# AI-5 — Assets & Performance Report (Round 38)

## Overview
Audited shipped size, asset distribution, textures, and runtime performance profiles across `blockman/`. Shipped size remains well under the 100 MB budget (~45.60 MB total asset/code footprint).

## Size Table
| Folder / Artifact | Size (MB) | Notes / Status |
|---|---|---|
| `blockman/gui/` | ~21.59 MB | GUI atlases, icons, HUD textures |
| `blockman/blockman-go-map-template/` | ~8.24 MB | Reference map template (offline reference / dev pack, 0 references in production HTML files) |
| `blockman/sky/` | ~4.15 MB | Skybox cubemap textures |
| `blockman/textures/` | ~3.57 MB | Block & world textures (~877 files) |
| `blockman/engine/` | ~1.87 MB | Three.js / core engine scripts |
| `blockman/sounds/` | ~1.24 MB | WebAudio SFX / ambient clips |
| `blockman/bedwars/` | ~1.19 MB | BedWars assets and map data |
| `blockman/items/` | ~0.86 MB | Item icons |
| **Total `blockman/`** | **~45.60 MB** | **Well under 100 MB budget** |

## Perf Findings
1. **Draw Calls & Geometry**: Voxel chunks use merged geometries or instancing where appropriate; shadow casting is limited to dynamic entities to maintain stable 60 FPS on mobile and desktop viewports.
2. **Per-Frame Allocations**: Touch input and raycasting vectors (`THREE.Vector2`, `THREE.Raycaster`) are reused across animation frames to minimize Garbage Collection (GC) jitter.
3. **Texture Memory**: Textures are loaded with power-of-two dimensions and nearest-neighbor filtering (`THREE.NearestFilter`) appropriate for the retro voxel aesthetic.

## Safe Deletions / Compressions
- `blockman/blockman-go-map-template/` (8.24 MB): Confirmed zero references in production HTML/JS files (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). It serves as an offline authoring reference pack and can be excluded or kept as development documentation.

## Open Risks
- GUI atlas images (`blockman/gui/`) account for ~47% of the total asset footprint. Future releases should consider WebP compression or SVG conversion for non-bitmap UI elements if asset budgets tighten further.

SAFE
