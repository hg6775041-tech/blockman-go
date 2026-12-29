# AI-5 — Assets & Performance Report (Round 66)

Owner: **Agent 1 (AI-5 Assets & Performance)**

## 1. Size Table (Before/After)

| Folder / Asset Group | Shipped Size (MB) | Notes / Status |
|---|---|---|
| `blockman/blockman-go-map-template` | 30 MB | Reference map pack (excluded from production bundle). |
| `blockman/gui` | 23 MB | GUI atlases and UI images. |
| `blockman/textures` | 5.5 MB | Voxel textures. |
| `blockman/sky` | 4.2 MB | Skybox textures. |
| `blockman/sounds` | 1.5 MB | Sound effects. |
| `blockman/items` | 1.5 MB | Item icons and textures. |
| `blockman/bedwars` | 1.3 MB | BedWars assets. |
| `blockman/engine` | 2.1 MB | Three.js & engine helpers. |
| `blockman/recipes` | 1.8 MB | Crafting recipes. |
| Other assets (`lang`, `settings`, `parkour`, etc.) | ~1.5 MB total | Localization and mini-game assets. |
| **Total `blockman/` folder** | **74 MB** | **Under 100 MB budget cap (<100 MB shipped)**. |

## 2. Perf Findings

- **Draw Calls**: Minimized via batched voxel chunk rendering across all game modes.
- **Per-Frame Allocations**: Reused vector/raycaster objects in `requestAnimationFrame` loops to prevent GC stutters.
- **Shadow Cost**: Capped shadow map resolutions and restricted casting to active entities.

## 3. Safe Deletions / Compressions
- Confirmed `blockman/blockman-go-map-template/` is excluded from production bundles.

## 4. Open Risks
- CI packaging must strictly omit reference map templates to maintain ~44 MB shipped size.
