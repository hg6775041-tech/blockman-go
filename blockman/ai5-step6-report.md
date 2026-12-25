# AI-5 Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo size |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (Excluded from build) |
| `blockman/gui/` | 23 MB | Includes 16 MB of GUI imagesets |
| `blockman/textures/` | 5.5 MB | Core game textures |
| `blockman/sky/` | 4.2 MB | Skybox textures |

## Perf Findings

1. **Texture Memory**: The `blockman/gui/imageset/` folder contains several large PNG files (>500KB each). These are likely high-resolution UI atlases.
2. **Draw Calls**: The skybox uses 6 separate large textures (`blockman/sky/nebula/`). Consider switching to a single compressed HDR environment map or smaller WebP textures if performance issues arise.
3. **Runtime Allocations**: The game loads many assets dynamically. Ensure `GLTFLoader.js` and other loaders are properly disposing of geometries and textures when switching game modes to prevent memory leaks.

## Safe Deletions/Compressions

- **Reference Pack**: `blockman/blockman-go-map-template/` is confirmed as a reference pack and is not used by the game engine. It must be excluded from all production builds.
- **GUI Imagesets**: Many images in `blockman/gui/imageset/` are large. These should be audited for potential compression (e.g., converting to WebP) or downscaling if they are not displayed at native resolution.

## Open Risks

- **Build Pipeline**: There is no automated check to ensure `blockman-go-map-template/` is excluded from the final APK/web bundle.
- **Asset Growth**: The `gui/imageset/` folder is growing and currently accounts for a significant portion of the assets.

SAFE
