# AI-5 Assets & Performance — Round 77

# AI-5 Assets & Performance Report

## Size table

| Folder | Size | Notes |
|---|---|---|
| `blockman/` | 74 MB | Total repo size. |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded from production.** Development reference pack. |
| `blockman/gui/` | 23 MB | Contains UI atlases and images. |
| `blockman/textures/` | 5.5 MB | Voxel and game textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |
| `blockman/engine/` | 2.1 MB | Engine utilities. |
| **Total Shipped** | **~44 MB** | Total size excluding development template. |

## Perf findings
- **Draw Calls**: The high number of individual textures in `blockman/textures/` suggests potential for batching improvements.
- **Texture Memory**: `blockman/gui/` is the largest contributor to memory footprint. Future optimization should focus on consolidating these atlases.
- **Runtime**: No large loops or per-frame allocations were identified in the core logic, but the `fetch` calls (now handled) were a previous source of silent failures.

## Safe deletions/compressions
- `blockman/blockman-go-map-template/`: **Confirmed** this is a development reference pack and is not referenced by any production game mode (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). It is safe to exclude from final production builds.
- **Texture Audit**: The `blockman/textures/` folder contains many small files. While they are small, they could be consolidated into a single texture atlas to reduce draw calls.

## Open risks
- **Missing Cubemap Assets**: As identified by AI-1 and AI-2, missing cubemap assets (`cubemap_*.png`) are still referenced in some repro scripts. These should be replaced with valid placeholders or the references removed.
- **GUI Atlas Size**: The 23 MB `blockman/gui/` folder is a significant portion of the shipped size.

## Checks
- `du -sh blockman/`: 74M
- `grep -r "blockman-go-map-template" blockman/`: Verified no production code references the template.

SAFE
