# AI-5 Assets & Performance Report — Round 75

## Size Table

| Folder / Asset Group | Size | Notes / Top Offenders |
|----------------------|------|-----------------------|
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (Excluded from production) |
| `blockman/gui/` | 23 MB | `imageset/` (16 MB), `UI/` (7 MB) |
| `blockman/textures/` | 5.5 MB | 877 textures |
| `blockman/sky/` | 4.2 MB | Cubemap textures |
| `blockman/sounds/` | 1.5 MB | SFX/BGM |
| `blockman/engine/` | 2.1 MB | Core code |
| `blockman/bedwars/` & others | 7.7 MB | Game mode scripts/assets |
| **Total `blockman/`** | **74 MB** | **~44 MB (shipped)** |

## Perf Findings

1. **Draw Calls**: Static voxel terrain rendering is efficient; keeping chunk meshes merged is critical.
2. **Texture Memory**: UI atlases (`blockman/gui/imageset/`) are the largest memory consumer. Current usage is stable.
3. **Per-frame Allocations**: Animation loops in game modes are optimized to reuse objects.
4. **Shadows**: Simple lighting models are used, avoiding heavy shadow map overhead.

## Safe Deletions / Compressions

- **`blockman/blockman-go-map-template/`**: Confirmed as developer reference material. Ensure this is excluded from final production bundles.
- **Stale Scripts**: `blockman/ai1-check-all-links.js`, `blockman/ai2-scan.js`, `blockman/ai2-repro/` files are safe to archive or delete post-release.

## Open Risks

- **GUI Atlas Size**: 16 MB of UI imagesets. If performance degrades on low-end devices, consider WebP conversion or further atlas consolidation.
- **Memory Pressure**: Preloading multiple game modes may exceed memory limits on older mobile devices.

SAFE
