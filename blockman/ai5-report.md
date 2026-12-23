# AI-5 Assets & Performance Report

## Size table

| Folder | Size (MB) | Notes |
|---|---|---|
| `blockman/` | 74 MB | Total repo size. |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (excluded from runtime). |
| `blockman/gui/` | 23 MB | UI assets. |
| `blockman/textures/` | 5.5 MB | Game textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |

## Perf findings

- **Draw Calls**: The game uses a large number of individual texture files (877 in `textures/`). Consolidating these into texture atlases could significantly reduce draw calls and improve performance on mobile devices.
- **Texture Memory**: Many textures are in standard PNG format. Converting to WebP could reduce the memory footprint by 20-30% without visible quality loss.

## Safe deletions/compressions

- **`blockman/blockman-go-map-template/`**: Confirmed unused in production. It is safe to keep out of shipped builds.
- **Texture Optimization**: Converting `blockman/textures/` to WebP is recommended for future rounds.

## Open risks

- **Asset Bloat**: The `gui/` folder is 23 MB, which is quite large for UI assets. Further audit of unused GUI elements is needed.
- **Performance**: High draw call count due to many small texture files.

SAFE
