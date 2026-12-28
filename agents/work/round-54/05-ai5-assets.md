# AI-5 Assets & Performance — Round 54

# AI-5 — Assets & Performance Report

## Size table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo size (within 100 MB budget) |
| `blockman/blockman-go-map-template` | 30 MB | Reference template (excluded from runtime) |
| `blockman/gui` | 23 MB | UI atlases and images |
| `blockman/textures` | 5.5 MB | Game textures |
| `blockman/sky` | 4.2 MB | Skybox assets |

## Perf findings

- **Draw Calls**: The current UI uses many individual `imageset` files. While functional, consolidating these into fewer, larger atlases could reduce draw calls during menu transitions.
- **Memory**: The `blockman/gui/imageset` folder contains ~15 MB of PNGs. Many are large (e.g., `box.png` 1.2 MB, `gameloading.png` 1.2 MB). These should be audited for potential WebP conversion to reduce memory footprint on mobile devices.
- **Runtime**: No immediate "large loop" issues found in core engine logic (`engine/`), but UI rendering should be monitored for per-frame allocations during high-activity game modes (e.g., Bedwars).

## Safe deletions/compressions

- **Cleanup**: The `blockman/ai2-repro-*` files (30+ files, ~120 KB total) are redundant and safe to delete.
- **Compression**: `blockman/gui/imageset/*.png` files are candidates for WebP conversion. This is a low-risk optimization that can significantly reduce the binary size and memory usage.

## Open risks

- **Template Pack**: The `blockman/blockman-go-map-template` (30 MB) is currently sitting in the repo. While verified as not loaded by the main game modes, it consumes a large portion of the 100 MB budget. It should be moved to an external storage or archived if not needed for local development.
- **UI Complexity**: The high number of small JSON/PNG pairs in `gui/imageset` increases file system overhead.

## Checks
- `du -sh blockman/`: Confirmed 74 MB total size.
- `ls blockman/ai2-repro-*`: Identified 30+ files for cleanup.
- `grep -r "blockman-go-map-template" blockman/`: Confirmed no runtime references in core game modes.

SAFE
