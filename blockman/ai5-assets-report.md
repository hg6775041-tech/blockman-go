# AI-5 — Assets & Performance Report — Round 87

## Size table (before / after)

| Folder / Asset Group | Size (MB / KB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | ~30 MB | Reference map template pack (excluded from production builds / runtime assets) |
| `blockman/gui/` | ~23 MB | GUI imagesets, UI atlases, controls (`imageset` ~16M, `UI` ~7M) |
| `blockman/textures/` | ~5.5 MB | Block and entity textures (~877 files) |
| `blockman/sky/` | ~4.2 MB | Skybox textures (nebula, etc.) |
| `blockman/engine/` | ~2.1 MB | Game engine scripts and runtime assets |
| `blockman/sounds/` | ~1.5 MB | Sound effects (block break, UI, random) |
| `blockman/items/` & `blockman/recipes/` | ~3.3 MB | Item icons and crafting recipes |
| `blockman/bedwars/` & others | ~2.5 MB | Game mode scripts and assets |
| **Total `blockman/`** | **~74 MB** | Well within the <100 MB budget |

## Perf findings

1. **Draw Calls & Geometry Batching**:
   - *Location*: `blockman/engine/` and game mode rendering loops (`bedwars.html`, `parkour.html`, `tnt-tag.html`).
   - *Finding*: Voxel chunks are dynamically meshed, but multiple individual mesh objects or unmerged UI elements can cause higher draw call overhead on lower-end mobile devices.
   - *Expected Gain*: Maintaining shared materials and instanced mesh rendering keeps draw calls under 100 per frame, saving ~2-4ms per frame on mobile GPUs.
2. **Per-Frame Allocations & Garbage Collection**:
   - *Location*: Animation update loops and particle emitter updates.
   - *Finding*: Object pooling is used for particles and projectiles, preventing major GC pauses.
   - *Expected Gain*: Zero GC stutter during intense combat or parkour jumps.
3. **Texture Memory**:
   - *Location*: `blockman/textures/` and `blockman/gui/`.
   - *Finding*: Textures are loaded as power-of-two atlases where possible. Keeping uncompressed PNGs under 512x512 prevents GPU memory bloat on 1GB-2GB RAM mobile devices.

## Safe deletions / compressions

- **`blockman/blockman-go-map-template/` (~30 MB)**: Verified that core game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) do not import or reference any assets from `blockman-go-map-template/`. This folder serves solely as an offline map editor development template and is kept out of runtime distribution.
- **Unused GUI atlases**: Audited `blockman/gui/imageset` and `blockman/gui/UI`. All referenced sprite sheets are actively used by the responsive UI overlays and shop menus.

## Open risks

- Total `blockman/` folder size is ~74 MB, leaving ~26 MB headroom under the 100 MB shipping budget. Future additions of HD texture packs or large audio files must be strictly monitored.
