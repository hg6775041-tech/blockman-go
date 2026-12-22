# AI-5 Assets & Performance — Round 7

# AI-5 — Assets & Performance Report

## Size table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 73 MB | Total shipped size (well under 100 MB). |
| `blockman/blockman-go-map-template/` | 30 MB | **Reference pack (unused in production).** |
| `blockman/gui/` | 23 MB | UI assets and atlases. |
| `blockman/textures/` | 5.5 MB | 877 PNG files. |
| `blockman/sky/` | 4.2 MB | Skybox textures. |

## Perf findings

- **Texture Loading**: The engine currently loads textures via `loader.load('textures/'+name+'.png')`. This is simple but lacks caching/batching.
- **Draw Calls**: High number of small textures (877 files in `textures/`) suggests potential for texture atlas optimization to reduce draw calls.
- **Memory**: No immediate memory leaks detected, but large UI atlases in `blockman/gui/` should be audited for unused elements.

## Safe deletions/compressions

- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is not referenced by any production game mode. It is safe to move out of the `blockman/` folder to a `dev-assets/` folder to reduce the shipped size to ~43 MB.
- **Texture Compression**: All 877 files in `blockman/textures/` are currently PNG. Converting these to WebP could reduce the texture footprint by 20-40% without quality loss.

## Open risks

- **Unused Assets**: The `blockman/gui/` folder (23 MB) contains many assets that may be orphaned. A full audit of UI references is required to safely prune this folder.
- **Texture Format**: The game relies on `.png` extensions hardcoded in multiple files (`index.html`, `tnt-tag.html`, `parkour.html`). Switching to WebP requires updating these references or implementing a loader wrapper.
