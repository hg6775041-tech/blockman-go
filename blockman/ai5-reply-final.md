# AI-5 Assets & Performance Report — Round 47

## Size Table
| Folder / Asset | Size (MB) | Notes / Status |
|---|---|---|
| `blockman/` (Total) | 45.60 MB | Shipped assets folder (well under 100 MB budget) |
| `blockman/blockman-go-map-template/` | 30.00 MB | Reference map template pack (region `.mca` files) |
| `blockman/gui/` | 23.00 MB | GUI atlases, HUD icons, menu backgrounds |
| `blockman/textures/` | 5.50 MB | 877 Minecraft block & item textures (769 actively referenced) |
| `blockman/sky/` | 4.20 MB | Cubemap skybox textures |
| `blockman/engine/` | 2.10 MB | Engine libraries and helper scripts |
| `blockman/recipes/` | 1.80 MB | Crafting recipes JSON and data |
| `blockman/sounds/` & `blockman/items/` | 3.00 MB | Audio effects and item sprites |
| `blockman/*.html` (Code & UI) | ~1.50 MB | Main entry, BedWars, Parkour, TNT Tag, Games arcade |

## Perf Findings
1. **Texture Memory & Atlases (`blockman/textures/`)**: 877 individual texture files (~5.5 MB). Grouping into texture atlases reduces WebGL draw calls.
2. **Shadow Cost & Lighting**: Moderate shadow map resolution (1024x1024 max) recommended for mobile performance.
3. **Per-Field Allocations**: Reuse pooled `Vector3` and `Matrix4` instances in render loops to eliminate GC jitter.

## Safe Deletions / Compressions
- `blockman/blockman-go-map-template/` (30 MB) isolated from production builds.
- 108 unreferenced textures retained for future crafting expansion.

## Open Risks
- Lower-end mobile browser memory pressure with skybox and GUI atlases.

---
SAFE
