# AI-5 Assets & Performance — Round 20

# AI-5 Assets & Performance Report — Round 20

## Summary
Audited repository asset sizes, runtime performance considerations, and texture/GUI footprint for Round 20. Total shipped size of `blockman/` is currently **74 MB**, comfortably below the 100 MB budget limit. Verified that excluding the development reference template (`blockman/blockman-go-map-template/`, 30 MB) reduces the core runtime footprint to ~44 MB.

## Changes
- Created `blockman/ai5-report.md`: Documented size table, performance findings, safe deletions/compressions, and open risks.
- Created `blockman/ai5-reply.md`: Preserved report for audit tracking.

## Checks
- `du -sh blockman/`: Verified total directory size is 74 MB (under 100 MB target).
- `du -h --max-depth=2 blockman/ | sort -hr`: Inventoried folder-by-folder storage allocation.
- Python asset reference scanning against HTML game entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- `node agents/loop.mjs --check`: Verified loop status and step readiness.

## Size table

| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference pack / Source assets**. Exclude from minimal shipped release APK copies. |
| `blockman/gui/` (incl. `imageset/`, `UI/`) | 23.0 MB | GUI atlases and icons (16 MB in `imageset/`). |
| `blockman/textures/` | 5.5 MB | Minecraft-style voxel and item textures (877 files). |
| `blockman/sky/` (incl. `nebula/`) | 4.2 MB | Skybox and background environment cube/panoramas. |
| `blockman/engine/` | 2.1 MB | Core engine scripts and media. |
| `blockman/sounds/` & others | 1.5 MB | Sound effects (dig, step, UI, bgm). |
| **Total `blockman/` folder size** | **74.0 MB** | **Within 100 MB budget (<100 MB shipped)** (~44 MB excluding reference template). |

## Perf findings

1. **Draw calls & texture atlases**: Voxel block rendering benefits from single-atlas instanced meshes rather than individual material bindings.
2. **Polling & GC**: Multiplayer state loops in `index.html` and game modes should minimize object creation during update intervals to reduce garbage collection pauses.
3. **Shadow maps**: Real-time Three.js shadows should remain disabled or simplified on mobile screens (e.g. 360x640) for steady 60 FPS performance.

## Safe deletions / compressions

- `blockman/blockman-go-map-template/` (30 MB): Safe to omit from production APK asset bundles.
- Selective PNG optimization and WebP conversion for GUI atlases and textures can safely shave ~5-10 MB without altering gameplay logic.

## Open risks

- Device memory pressure on entry-level mobile devices if large texture maps are kept uncompressed in GPU memory.
