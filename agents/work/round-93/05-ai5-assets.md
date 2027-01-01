# AI-5 Assets & Performance — Round 93

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size |
| `blockman/blockman-go-map-template/` | 30 MB | Reference template (Should be excluded from production) |
| `blockman/gui/` | 23 MB | UI assets |
| `blockman/textures/` | 5.5 MB | Block textures |
| `blockman/sky/` | 4.2 MB | Skybox |

## Perf Findings
- **High Memory Usage**: The `blockman/blockman-go-map-template/` folder is 30 MB, which is nearly 40% of the total `blockman/` directory. This is a development/reference template and should not be included in the final production build.
- **UI Assets**: `blockman/gui/` (23 MB) is large. Many images in `imageset/` are referenced via JSON configurations. Further audit is needed to identify unused images within these sets.
- **Runtime**: No immediate "large loop" issues found in core JS files, but texture memory could be optimized by converting large PNGs to WebP if browser support allows.

## Safe Deletions/Compressions
- **Exclude from Build**: The `blockman/blockman-go-map-template/` folder should be excluded from the final production deployment. This will immediately reduce the shipped size by ~30 MB.
- **Texture Optimization**: `blockman/textures/` and `blockman/gui/` can be audited for redundant or high-resolution assets that can be compressed without visual loss.

## Open Risks
- **Build Pipeline**: The current repository structure includes development templates in the same directory as production assets. A clear build/dist process is needed to separate these.
- **Asset Referencing**: Some UI assets are referenced dynamically via JSON. Deleting files without verifying all JSON references could break the UI.

SAFE
