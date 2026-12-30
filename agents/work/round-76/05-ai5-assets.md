# AI-5 Assets & Performance — Round 76

# AI-5 — Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size (within 100 MB budget) |
| `blockman/blockman-go-map-template` | 30 MB | Reference pack (Excluded from production) |
| `blockman/gui` | 23 MB | UI assets and imagesets |
| `blockman/textures` | 5.5 MB | Core game textures |
| `blockman/sky` | 4.2 MB | Skybox textures |

## Perf Findings
- **Draw Calls**: The `blockman-go-map-template` contains a high density of small block objects. While this is a reference pack, any production maps should utilize batching or chunking to keep draw calls low.
- **Texture Memory**: The `gui/imageset` folder (16 MB) is the largest UI component. Future optimization should focus on converting these to WebP or consolidating atlases to reduce memory overhead.
- **Runtime Allocations**: No large loops or per-frame allocations were identified in the core game entry points (`index.html`, `bedwars.html`).

## Safe Deletions/Compressions
- **AI Clutter**: 119 AI-generated report/reply markdown files in `blockman/` (total ~102 KB) are safe to delete.
- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is confirmed as a developer reference pack and is not loaded by the runtime game modes. It should be excluded from final production builds.

## Open Risks
- **Reference Pack Bloat**: The `blockman/blockman-go-map-template/` folder remains in the repository. While not loaded at runtime, it contributes significantly to the repo size and should be moved to a separate repository or ignored in future production build pipelines.
- **GUI Atlases**: The `gui/imageset` folder is large; future UI updates should prioritize asset compression.

## Checks
- `du -sh blockman/`: Verified total size is 74 MB.
- `grep -r "blockman-go-map-template" blockman/ --include=*.html --include=*.js`: Verified the reference pack is not loaded by the game.
- `node -e "..."` (custom script): Verified 119 AI markdown files exist in `blockman/`.

SAFE
