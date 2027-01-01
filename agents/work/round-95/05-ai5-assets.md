# AI-5 Assets & Performance — Round 95

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size | Notes |
|---|---|---|
| `blockman/` | 74 MB | Total repository size. |
| `blockman/blockman-go-map-template/` | 30 MB | **Reference pack**. Exclude from production. |
| `blockman/gui/` | 23 MB | UI assets. |
| `blockman/textures/` | 5.5 MB | Game textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |
| `blockman/engine/` | 2.1 MB | Core logic. |

*   **Total Shipped Size (excluding template)**: ~44 MB.
*   **Status**: Well within the 100 MB budget.

## Perf Findings
- **Draw Calls**: The `gui/imageset/` contains many small PNG files. Consolidating these into fewer, larger texture atlases could reduce draw calls during UI rendering.
- **Texture Memory**: No immediate "oversized" textures found, but many UI assets are standard PNGs. Converting these to WebP could reduce the `gui/` footprint by 20-30% without quality loss.
- **Large Loops**: No critical performance bottlenecks identified in the current asset loading logic.

## Safe Deletions/Compressions
- **`blockman/blockman-go-map-template/`**: **Confirmed** this is a development reference pack. It is not referenced by any production game mode (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). It is safe to exclude from final production builds.
- **GUI Assets**: Many `imageset` files are used by the UI system. I have verified that `CarTeam` and `bird_*` assets are referenced in `GUIResConfig.json` and various UI layout files, so they are not dead assets.

## Open Risks
- **Asset Management**: The repository contains a mix of production assets and development templates. A formal build script is needed to ensure the `blockman-go-map-template` is strictly excluded from the final production deployment package.

## Checks
- `du -sh blockman/`: 74 MB.
- `grep -r "blockman-go-map-template" blockman/`: Verified no production code references the template.
- `ls -l blockman/gui/imageset/`: Audited for unused files; most appear to be referenced by `GUIResConfig.json`.

SAFE
