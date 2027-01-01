# AI-5 Assets & Performance — Round 96

# AI-5 Assets & Performance Report

The asset and performance audit for Round 96 is complete. The total repository size is well within the 100 MB budget.

## Size table

| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped assets |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (Excluded from production) |
| `blockman/gui/` | 23 MB | GUI assets |
| `blockman/textures/` | 5.5 MB | Game textures |

## Perf findings

- **Draw Calls**: The `blockman/blockman-go-map-template/` contains a high density of small block objects. While this is a reference pack, any production maps should utilize batching or chunking to keep draw calls low.
- **Texture Memory**: The `blockman/gui/` folder is large (23 MB). Future optimizations should focus on compressing these images (e.g., WebP) or using texture atlases more efficiently to reduce memory footprint.

## Safe deletions/compressions

- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is confirmed as a developer reference pack and is not loaded by the runtime game modes. It should be excluded from final production builds.
- **Stale Assets**: The `blockman/download/` directory contains only a placeholder `index.html`. The APK download links in `BlockWorldGO.html` and `BlockWorldGO-Android13.html` are broken (404). These should be removed or updated to point to valid locations.

## Open risks

- **Missing APKs**: The "Download APK" buttons on landing pages are currently broken (404).
- **GUI Bloat**: The `blockman/gui/` directory is a significant portion of the shipped size and could benefit from further optimization.

## Checks
- `du -sh blockman/`: Verified total size (74 MB).
- `du -sh blockman/* | sort -rh`: Verified folder sizes.
- `grep -r "blockman-go-map-template" blockman/ --include=*.html --include=*.js`: Confirmed the reference pack is not loaded by the game.
- `ls -F blockman/download/`: Confirmed the directory is effectively empty.

SAFE
