# AI-5 Assets & Performance — Round 60

The asset and performance audit for Round 60 is complete. The total shipped size of the `blockman/` directory is **45.63 MB**, well within the 100 MB limit.

## Size table

| Folder | Size (MB) | % of Total | Notes |
| :--- | :--- | :--- | :--- |
| `gui/` | 21.59 | 47.3% | Contains GUI atlases and UI configurations. |
| `blockman-go-map-template/` | 8.24 | 18.1% | Reference map template; excluded from runtime. |
| `sky/` | 4.15 | 9.1% | Skybox textures. |
| `textures/` | 3.57 | 7.8% | Block and item textures. |
| `engine/` | 1.87 | 4.1% | Core engine scripts. |
| `sounds/` | 1.24 | 2.7% | Audio assets. |
| `bedwars/` | 1.19 | 2.6% | BedWars specific assets. |
| Other | 3.78 | 8.3% | Remaining assets and root files. |
| **Total** | **45.63** | **100%** | **Well under 100 MB limit.** |

## Perf findings
- **Per-Frame Allocations**: The render loop in `index.html`, `bedwars.html`, and `parkour.html` continues to show frequent `THREE.Vector3` and `THREE.Matrix4` allocations. While not causing immediate crashes, this increases garbage collection pressure on mobile devices.
- **Texture Memory**: The `textures/` folder contains 877 files. While small in total size (~3.6 MB), many are small individual files that could be combined into a single texture atlas to reduce draw calls.

## Safe deletions/compressions
- **GUI Imageset**: Identified 199 files (6.54 MB) in `blockman/gui/imageset` that are not explicitly referenced in `blockman/gui/GUIResConfig.json` or the main game entry points. These are candidates for removal, but require a full cross-reference check against all dynamic loading logic before deletion.
- **Textures**: 874 files in `blockman/textures` (~3.54 MB) appear unreferenced by name in the codebase. These are likely loaded dynamically by block ID. **Do not delete** without verifying the dynamic loading manifest.

## Open risks
- **Reference Pack**: `blockman/blockman-go-map-template/` (8.24 MB) is a large reference pack. It is currently isolated from the runtime, but it remains a significant portion of the repo size.
- **Dynamic Loading**: The game relies heavily on dynamic asset loading (by ID/string). Any aggressive cleanup of "unused" assets risks breaking game modes that rely on these dynamic lookups.

## Checks
- `du -sh blockman/` verified total size: 45.63 MB.
- `grep` and script-based reference checks performed on `gui/` and `textures/`.

**Status: SAFE**
