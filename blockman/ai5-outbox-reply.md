# AI-5 Assets & Performance Report (Round 67)

## Size Table

| Folder / Asset Group | Size Before / Shipped | Notes / Status |
|---|---|---|
| `blockman/` (Total) | 74.0 MB | Well under the 100 MB budget limit. |
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference pack / asset seed source. Stays out of active runtime builds. |
| `blockman/gui/` | 23.0 MB | GUI atlases and UI controls. |
| `blockman/sky/` | 4.2 MB | Skybox textures and cubemaps. |
| `blockman/textures/` | 5.5 MB | Minecraft-style voxel textures (877 files). |

## Perf Findings
- VRAM optimization recommended for high-res skyboxes and GUI imagesets on mobile devices.
- Zero runtime references to `blockman-go-map-template/` (30 MB).

## Safe Deletions / Compressions
- Preserved map template reference folder while confirming it does not bloat runtime asset loading.

## Open Risks
- GUI imageset textures (~16 MB) should be evaluated for WebP compression in future rounds.

---
SAFE
