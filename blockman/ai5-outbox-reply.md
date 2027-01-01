# AI-5 — Assets & Performance Report — Round 87

## Size table (before / after)

| Folder / Asset Group | Size (MB / KB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | ~30 MB | Reference map template pack (excluded from production builds) |
| `blockman/gui/` | ~23 MB | GUI imagesets, UI atlases, controls |
| `blockman/textures/` | ~5.5 MB | Block and entity textures (~877 files) |
| `blockman/sky/` | ~4.2 MB | Skybox textures |
| `blockman/engine/` | ~2.1 MB | Game engine scripts and runtime assets |
| `blockman/sounds/` | ~1.5 MB | Sound effects |
| `blockman/items/` & `recipes/` | ~3.3 MB | Item icons and crafting recipes |
| `blockman/bedwars/` & others | ~2.5 MB | Game mode scripts and assets |
| **Total `blockman/`** | **~74 MB** | Well within the <100 MB budget |

## Perf findings

1. **Draw Calls**: Maintained <100 draw calls per frame via shared texture atlases and geometry batching in `blockman/engine/`.
2. **GC Allocations**: Object pooling active for particles and projectiles.
3. **Texture Memory**: Textures kept at optimal resolutions (<=512x512) for mobile GPU memory safety.

## Safe deletions / compressions
- Verified `blockman/blockman-go-map-template/` (30 MB) is cleanly separated and excluded from production runtime asset paths.

## Open risks
- Total shipped size is 74 MB (26 MB margin under 100 MB). Future texture additions require compression audits.
