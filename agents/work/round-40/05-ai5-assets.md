# AI-5 Assets & Performance — Round 40

# AI-5 Assets & Performance Report

## Size table
| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo assets |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded from production** |
| `blockman/gui/` | 23 MB | UI atlases and icons |
| `blockman/sky/` | 4.2 MB | Skybox textures |
| `blockman/textures/` | 5.5 MB | Voxel textures |
| **Total Shipped** | **~44 MB** | **Well under 100 MB limit** |

## Perf findings
- **Texture Memory**: The `gui/imageset/` folder contains many large PNG files (e.g., `rune.png` 1.5MB, `gameloading.png` 1.2MB). These should be converted to WebP to reduce memory footprint and download size.
- **Draw Calls**: The current GUI system uses many individual atlas files. Consolidating these into fewer, larger atlases could reduce draw calls if the engine supports it.
- **Large Loops**: No immediate large loops found in core game logic, but `bedwars.html` and `parkour.html` should be monitored for per-frame allocations during high-action sequences.

## Safe deletions/compressions
- **Cleanup**: The `blockman/ai2-repro/` folder (120 KB) is redundant and can be safely removed to clean up the workspace.
- **Compression**: The PNG files in `blockman/gui/imageset/` are candidates for WebP conversion. This is a low-risk optimization that can save ~30-50% of the GUI asset size.

## Open risks
- **Reference Pack**: The `blockman/blockman-go-map-template/` (30 MB) is a large folder that must remain excluded from production builds. Any accidental inclusion in a build pipeline would push the game dangerously close to the 100 MB limit.
- **Mobile Performance**: While UI tap targets have been addressed, the overall rendering performance on low-end mobile devices (360x640) remains a potential bottleneck due to the number of textures and potential overdraw.

## Checks
- `du -sh blockman/`: 74 MB.
- `ls -F blockman/ | grep ai2-repro`: Confirmed existence of clutter.
- `grep -r "blockman-go-map-template" blockman/`: Confirmed no production code references the template.

**SAFE**
