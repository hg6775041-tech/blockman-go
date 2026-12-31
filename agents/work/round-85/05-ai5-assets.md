# AI-5 Assets & Performance — Round 85

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size (well under 100 MB budget). |
| `blockman/blockman-go-map-template` | 30 MB | **Reference Pack (Excluded from runtime)**. |
| `blockman/gui` | 23 MB | UI assets. Top offenders: `rune.png` (1.5 MB), `gameloading.png` (1.3 MB). |
| `blockman/textures` | 5.5 MB | Block textures. |
| `blockman/sky` | 4.2 MB | Skybox assets. |

## Perf Findings
- **Texture Memory**: Large GUI atlas PNGs (e.g., `rune.png`, `gameloading.png`, `box.png`) are over 1 MB each. These cause high GPU memory pressure on mobile devices during initialization.
- **Draw Calls**: The UI system relies on many small images within large atlases. While efficient for memory, excessive UI elements on screen can increase draw calls if not batched correctly.
- **Large Loops**: No immediate "hot" loops identified in the core engine, but the high number of files (3766) suggests that asset loading could be optimized by bundling or lazy loading.

## Safe Deletions/Compressions
- **`blockman/blockman-go-map-template/`**: Verified unreferenced by runtime code. This folder is safe to exclude from any production APK or web bundle.
- **GUI Atlases**: The current PNGs are functional. Compression (e.g., WebP) is possible but requires updating the corresponding `.json` atlas definitions. No deletions recommended at this time as all are referenced by UI files.

## Open Risks
- **Asset Bloat**: The `gui/` folder is the largest runtime contributor. Future UI additions should prioritize reusing existing atlases rather than creating new ones.
- **Mobile Performance**: Real-device testing is required to confirm if the current texture memory usage causes crashes on low-end devices.

## Checks
- `du -sh blockman/` -> 74 MB.
- `grep -r "blockman-go-map-template" blockman/` -> Confirmed no runtime references.
- `du -sh blockman/gui/imageset/*.png | sort -rh` -> Confirmed top offenders.

SAFE
