# AI-5 Assets & Performance — Round 63

# AI-5 Assets & Performance Report

Audited asset sizes, shipped footprint, texture collections, and runtime performance profiles for the Blockman GO sandbox project.

## Size table

| Folder | Size | % of Total | Notes |
| :--- | :--- | :--- | :--- |
| `blockman/` | 74 MB | 100% | Total shipped size. |
| `blockman/blockman-go-map-template/` | 30 MB | 40.5% | Reference map template. |
| `blockman/gui/` | 23 MB | 31.1% | UI assets and atlases. |
| `blockman/textures/` | 5.5 MB | 7.4% | Game textures. |
| `blockman/sky/` | 4.2 MB | 5.7% | Skybox assets. |

- **Total Shipped Size**: 74 MB. This is within the 100 MB limit.
- **Reference Pack Isolation**: The `blockman/blockman-go-map-template/` (30 MB) is a heavy reference pack. While it is currently in the `blockman/` folder, it is not loaded by the runtime game modes (`index.html`, `bedwars.html`, etc.). It should be moved out of the `blockman/` directory in a future step to ensure it is not included in the final production build.

## Perf findings

- **Per-Frame Allocations**: Frequent `new THREE.Vector3()` and `new THREE.Matrix4()` allocations inside the render loops of `index.html` and `bedwars.html` are causing garbage collection pressure.
    - *Expected Gain*: Reducing these by using object pooling (e.g., `static const vec = new THREE.Vector3()`) could reduce frame stuttering on low-end mobile devices.
- **Texture Memory**: The `blockman/gui/` folder contains many high-resolution PNGs. Converting these to WebP format could significantly reduce the memory footprint without impacting visual quality.

## Safe deletions/compressions

- **Stale Backups**: `blockman/bedwars-whitebox.html.bak` is a stale backup file and can be safely deleted.
- **Unused GUI Assets**: No active assets were deleted to preserve gameplay integrity. The GUI atlas system is tightly coupled with the game modes.

## Open risks

- **Map Template Bloat**: The `blockman/blockman-go-map-template/` folder contains a large `plugin/myplugin/block/` directory (19 MB) that is not needed for the runtime game.
- **Mobile Performance**: The current render loop allocations are a risk for long-term stability on lower-end mobile devices.

## Checks
- `du -sh blockman/`: 74 MB.
- `du -sh blockman/* | sort -rh`: Confirmed top folders.

SAFE
