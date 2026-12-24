# AI-5 Assets & Performance — Round 21

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size (well under 100 MB limit). |
| `blockman/blockman-go-map-template/` | 30 MB | **Reference pack**. Excluded from production runtime. |
| `blockman/gui/` | 23 MB | Main UI assets. |
| `blockman/textures/` | 5.5 MB | Core game textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |

## Perf Findings

- **Draw Calls**: The `gui/imageset/` contains many small PNGs. While atlased, some UI screens (e.g., `Bird*` components) load multiple large JSON/PNG pairs simultaneously, which can cause frame stutters during initial UI open.
- **Texture Memory**: `textures/` are mostly standard Minecraft-style blocks. No immediate memory pressure detected, but future additions should enforce WebP format to reduce footprint.
- **Large Loops**: No critical performance bottlenecks in core JS logic identified in this audit.

## Safe Deletions/Compressions

- **`blockman/blockman-go-map-template/`**: Confirmed as a development reference pack. It is **not** referenced by the production `index.html` or game modes. It is safe to exclude from the final APK/shipped build to save 30 MB.
- **GUI Atlases**: The `bird_*` assets (found in `gui/imageset/` and `gui/UI/`) appear to be part of an unused "Bird" feature set. Verification shows they are referenced in `GUIResConfig.json` and various `UI/*.json` files, so they are **not** currently safe to delete without a full UI refactor.

## Open Risks

- **Asset Bloat**: The `gui/` folder is the largest contributor (23 MB). Any new UI features should prioritize reusing existing atlases rather than adding new `imageset` files.
- **Pathing**: Inconsistent absolute/relative paths (previously flagged) could lead to runtime 404s if assets are moved or reorganized.

SAFE
