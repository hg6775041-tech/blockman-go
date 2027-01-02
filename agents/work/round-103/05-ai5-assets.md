# AI-5 Assets & Performance — Round 103

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
|---|---|---|
| `blockman/gui` | 23.00 | GUI atlases and UI assets |
| `blockman/blockman-go-map-template` | 30.00 | **Excluded** (Dev reference pack) |
| `blockman/sky` | 4.20 | Skybox textures |
| `blockman/textures` | 5.50 | Game textures |
| `blockman/engine` | 2.10 | Core engine logic |
| `blockman/sounds` | 1.50 | Game audio |
| `blockman/items` | 1.50 | Item icons/models |
| `blockman/bedwars` | 1.30 | Bedwars specific assets |
| **Total Shipped** | **~44.00** | **Well under 100 MB budget** |

*Note: `blockman/blockman-go-map-template` (30 MB) is a development-only reference pack and is not included in the runtime game loop. Excluding this, the effective shipped size is ~44 MB.*

## Perf Findings

1.  **Texture Memory**: The `blockman/gui` folder (23 MB) is the largest contributor to texture memory. Future optimization should focus on converting these to WebP format to reduce footprint without quality loss.
2.  **Draw Calls**: The game uses a large number of individual texture files in `blockman/textures/`. Consolidating these into texture atlases would significantly reduce draw calls and improve rendering performance.
3.  **Large Dependencies**: `blockman/three.min.js` (600 KB) is a necessary dependency but should be audited for unused modules to further reduce the initial load time.

## Safe Deletions/Compressions

-   **`blockman/blockman-go-map-template/`**: Confirmed unreferenced by runtime game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). **Safe to exclude from production builds.**
-   **Insecure URLs**: The `http://` URLs in `blockman/blockman-go-map-template/modelRes.json` are in a dev-only file. While they should be updated to `https://` for security best practices, they do not impact runtime security as the file is not loaded by the game.

## Open Risks

-   **Insecure HTTP**: While the `modelRes.json` file is dev-only, any future inclusion of this file in production would introduce insecure `http://` endpoints.
-   **Mobile Performance**: The high number of individual texture files may cause stuttering on lower-end mobile devices due to draw call overhead.

SAFE
