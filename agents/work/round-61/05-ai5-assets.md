# AI-5 Assets & Performance — Round 61

# AI-5 — Assets & Performance Report

## Size table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/blockman-go-map-template` | 30 | Reference pack, not used in production. |
| `blockman/gui` | 23 | Includes `imageset/` (16 MB). |
| `blockman/textures` | 5.5 | 877 files, potential for atlas packing. |
| `blockman/sky` | 4.2 | Skybox textures. |
| **Total** | **74** | Well within 100 MB limit. |

## Perf findings

- **Texture Overhead**: The `blockman/textures/` folder contains 877 individual files. While small in total size (5.5 MB), this can cause high draw call counts and texture memory fragmentation.
- **DOM/UI**: Previous steps addressed null reference errors and tap target sizes in `bedwars.html`. No new performance bottlenecks were identified in the current asset structure.

## Safe deletions/compressions

- **`blockman/blockman-go-map-template/`**: Confirmed this is a reference pack and not used by the game modes. Deleting this would save 30 MB.
- **`blockman/gui/imageset/`**: Audit shows all files are referenced by at least one JSON or HTML file. No safe deletions found here.

## Open risks

- **Asset Management**: The game relies on a large number of small files. Future growth should prioritize atlas packing for textures and UI elements to keep draw calls low.
- **Template Folder**: The `blockman-go-map-template` folder is currently included in the repo. It should be removed from the final build artifact to save 30 MB.

## Checks
- `du -sh blockman/`: 74M
- `grep` for asset references: Confirmed all files in `blockman/gui/imageset/` are referenced.

SAFE
