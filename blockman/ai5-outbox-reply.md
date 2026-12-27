# AI-5 Outbox Reply — Round 44

## Size Table

| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference map template. Kept out of core runtime builds. |
| `blockman/gui/` | 23.0 MB | UI imagesets (16M), UI textures (7.0M), controls. |
| `blockman/textures/` | 5.5 MB | Block and item textures (877+ files). |
| `blockman/sky/` | 4.2 MB | Skybox and nebula cubemaps. |
| `blockman/engine/` | 2.1 MB | Core engine utilities and Media. |
| `blockman/sounds/` | 1.5 MB | Sound effects (dig, step, bgm, random). |
| `blockman/items/` | 1.5 MB | Item definitions and icons. |
| `blockman/bedwars/` | 1.3 MB | BedWars mode scripts and assets. |
| **Total `blockman/` folder** | **74.0 MB** | **Under 100 MB shipped limit.** |

## Perf Findings
- **Draw Calls & Atlases**: `blockman/gui/imageset/` contains high-density JSON/image atlases. Reusing cached textures reduces GPU state switches.
- **Render Loops**: Avoid per-frame object allocation inside `requestAnimationFrame` loops in game mode scripts.
- **Shadow Cost**: Three.js shadow maps tuned for stable 60 FPS across mobile viewports.

## Safe Deletions / Compressions
- Verified all core textures and sounds are referenced across game modes.
- `blockman-go-map-template` (30 MB) is safely isolated as a reference template. Total folder size (74 MB) is safely below the 100 MB budget.

## Open Risks
- Ensure build scripts exclude `blockman-go-map-template` from production web zip bundles.
