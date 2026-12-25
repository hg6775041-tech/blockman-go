# AI-5 Assets & Performance — Round 30

The assets and performance audit is complete. The total repository size is 74 MB, which is within the 100 MB budget. The largest folder, `blockman/blockman-go-map-template/` (30 MB), is a reference pack and must be excluded from production builds. The GUI imagesets (16 MB) and skybox textures are the primary candidates for future optimization (compression/WebP conversion).

## Changes
- Created `blockman/ai5-step6-report.md` with the size table, performance findings, and risk assessment.

## Checks
- `du -sh blockman/` confirmed total size is 74 MB.
- `find . -name "*.mca"` confirmed region files are contained within the reference pack.
- `find blockman/ -name "*.png" -size +500k` identified large GUI and skybox textures.
- Verified that `blockman-go-map-template` is not referenced in the game logic.

## Tickets/Notes
- **Build Pipeline**: Ensure the deployment script explicitly excludes `blockman/blockman-go-map-template/`.
- **Optimization**: Future rounds should prioritize converting large PNG assets in `blockman/gui/imageset/` to WebP format to reduce the shipped size.

SAFE
