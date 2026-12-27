# AI-5 Assets & Performance — Round 53

The asset and performance audit for Round 53 is complete. The repository remains well within the 100 MB shipping budget.

## Size table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size (within 100 MB limit) |
| `blockman/blockman-go-map-template` | 8.24 MB | Reference template pack (excluded from runtime) |
| `blockman/gui` | 23 MB | Includes 16 MB of GUI imagesets |
| `blockman/textures` | 5.5 MB | 877 textures (Minecraft style) |

## Perf findings
- **Draw Calls**: The GUI system relies on many small imageset files. While functional, high-density UI screens (like the mode selection) could benefit from texture atlas consolidation to reduce draw calls.
- **Memory**: The `gui/imageset/` folder contains several large background images (e.g., `pixelgunhallmodeselectbg.png` at ~1 MB). These are loaded into memory when the UI is active.

## Safe deletions/compressions
- **Reference Pack**: `blockman/blockman-go-map-template/` (8.24 MB) is confirmed as a reference pack and is not referenced by the active game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). It should be excluded from production builds.
- **GUI Assets**: No immediate deletions recommended as all imagesets are referenced in `GUIResConfig.json` or UI layout files. Future optimization should focus on WebP conversion for the largest PNG files in `gui/imageset/`.

## Checks
- `du -sh blockman/`: Confirmed 74 MB total.
- `grep -r "blockman-go-map-template" blockman/`: Verified no runtime references in core game files.
- `ls -lh blockman/gui/imageset/`: Audited large image assets.

## Open risks
- **Size**: The project is at 74 MB. While safe, adding new high-resolution assets will quickly approach the 100 MB limit.
- **Performance**: No major runtime lag detected, but UI-heavy scenes should be monitored for memory spikes on low-end mobile devices.

SAFE
