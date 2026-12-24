# AI-5 Assets & Performance — Round 24

# AI-5 — Assets & Performance Report

## Size table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74.0 MB | Total repository size. |
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference pack**. Excluded from production. |
| `blockman/gui/` | 23.0 MB | UI assets. |
| `blockman/textures/` | 5.5 MB | Game textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |
| **Total Runtime** | **~44.0 MB** | **Well within 100 MB budget.** |

## Perf findings

- **Draw Calls**: The game uses many small textures in `blockman/textures/`. While this maintains the "Minecraft" look, it can increase draw calls.
- **Texture Memory**: `blockman/gui/imageset/` contains many large PNGs (e.g., `bedwar_result.png` at 786K, `box.png` at 1.2M). These should be evaluated for WebP conversion if memory pressure becomes an issue on low-end devices.
- **Large Loops**: No critical performance bottlenecks found in the current asset loading logic, but `blockman/index.html` and `blockman/bedwars.html` load assets dynamically; ensure `THREE.TextureLoader` is reused where possible to prevent memory leaks.

## Safe deletions/compressions

- **Orphaned Textures**: The following files in `blockman/textures/` appear unused (no references found in the codebase):
    - `christmas_pattern*.png` (16 files)
    - `christmas_pure*.png` (16 files)
    - *Note: These are safe to delete to reclaim ~128 KB.*
- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is a development reference template and must be strictly excluded from production APK asset distributions.

## Open risks

- **Asset Growth**: The `gui/` folder is the largest contributor to the runtime size (23 MB). Future UI additions should prioritize reusing existing atlases rather than adding new high-resolution images.
- **Mobile Performance**: While the current asset size is safe, the high number of individual files (5500+) may cause slow initial load times on older devices due to file system overhead. Consider bundling assets in future iterations.

## Checks
- `du -sh blockman/`: 74M.
- `grep -r "christmas_pattern" blockman/`: No references found.
- `grep -r "christmas_pure" blockman/`: No references found.

**SAFE**
