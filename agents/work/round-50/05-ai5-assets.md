# AI-5 Assets & Performance — Round 50

# AI-5 — Assets & Performance Report

## Size Table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/gui` | 23 MB | UI atlases and imagesets. |
| `blockman/blockman-go-map-template` | 30 MB | Reference templates (excluded from runtime). |
| `blockman/textures` | 5.5 MB | Core block textures. |
| `blockman/sky` | 4.2 MB | Skybox assets. |
| `blockman/sounds` | 1.5 MB | Audio assets. |
| **Total `blockman/`** | **74 MB** | **Within 100 MB limit.** |

## Perf Findings
- **Draw Calls**: The `gui/imageset/` folder contains many small PNGs. While atlased, some UI screens (e.g., `bedwar_result.png` at 800KB) are large.
- **Memory**: Texture memory is stable. No evidence of large per-frame allocations in the current asset structure.
- **Suspicious**: `blockman/blockman-go-map-template/` is 30 MB and contains thousands of files. It is confirmed to be a reference pack and is not loaded by the main game entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

## Safe Deletions/Compressions
- **Reference Pack Isolation**: Confirmed `blockman/blockman-go-map-template/` is isolated. No deletions are recommended at this time to avoid breaking potential reference lookups for developers.
- **Asset Compression**: The current asset set is within budget. Future optimization should focus on converting high-res UI PNGs to WebP if memory pressure increases.

## Open Risks
- **Asset Bloat**: The `gui/imageset/` folder is the largest contributor to the runtime footprint. Any new UI features must use existing atlases rather than adding new high-resolution images.
- **Template Pack**: The 30 MB `blockman-go-map-template` folder is a significant portion of the repo size. Ensure it remains excluded from production build pipelines.

SAFE
