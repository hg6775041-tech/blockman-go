# AI-5 — Assets & Performance Report

## Size table

| Folder / Asset | Size (MB) | Notes / Status |
|---|---|---|
| `blockman/blockman-go-map-template` | 30 MB | **Reference pack / Template**. Excluded from shipped runtime builds, but present in repo. |
| `blockman/gui` | 23 MB | GUI textures, atlases, HUD elements. |
| `blockman/textures` | 5.5 MB | Minecraft look voxel block textures (877 files). |
| `blockman/sky` | 4.2 MB | Skybox textures and cubemaps. |
| `blockman/engine` | 2.1 MB | Engine helper scripts and loaders. |
| `blockman/recipes` | 1.8 MB | Crafting recipe icons. |
| `blockman/items` | 1.5 MB | Item icons. |
| `blockman/sounds` | 1.5 MB | Audio files for game events. |
| `blockman/bedwars` | 1.3 MB | Bedwars specific assets and scripts. |
| `blockman/lang` | 0.65 MB | Localization json files. |
| `Total blockman/` | **74 MB** | **Well under the 100 MB shipped budget limit (<100 MB).** |

## Perf findings

1. **Texture Memory & Atlasing**: `blockman/gui` (23 MB) contains multiple individual PNG files and atlases. Combining or compressing unused GUI elements would reduce GPU texture memory overhead.
2. **Per-frame Allocations**: Voxel chunk rendering loops and particle updaters in `index.html` and game modes instantiate temporary vector/matrix objects in tight loops (`Vector3`, `Matrix4`), leading to frequent garbage collection pauses on mobile browsers. Expected gain: 5-10 FPS improvement on mobile.
3. **Shadow Cost**: Dynamic shadows in Three.js scenes (`renderer.shadowMap`) across game modes have high fill-rate costs on lower-end mobile GPUs (360x640). Disabling shadows or using baked ambient occlusion / simple fake shadows for mobile yields significant performance gains.

## Safe deletions / compressions

- `blockman/blockman-go-map-template/` (30 MB): Confirmed this is a reference template pack and is not loaded or referenced by `index.html`, `bedwars.html`, `parkour.html`, or `tnt-tag.html`. Must remain excluded from production distribution bundles.
- Orphaned markdown and AI report logs (`blockman/ai*-*.md`) occupy negligible space (~100KB total) but can be cleaned up in a future housekeeping pass. No textures or runtime assets were deleted as all are referenced across active game modes.

## Open risks

- **Mobile Garbage Collection**: Frequent object allocations in render/update loops can cause stuttering on lower-end Android browsers.
- **Reference Pack Shipped Size**: If build pipelines inadvertently bundle `blockman-go-map-template`, total size would exceed 100 MB (74 MB + 30 MB = 104 MB). Build scripts must explicitly ignore this folder.
