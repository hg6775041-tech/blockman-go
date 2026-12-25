# AI-5 Assets & Performance — Round 32

The asset and performance audit for Round 32 is complete. The total repository size is 74 MB, which is within the 100 MB budget. The `blockman/blockman-go-map-template/` (30 MB) remains excluded from production builds.

## Size table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/blockman-go-map-template/` | 30.0 | Dev reference pack, excluded from runtime. |
| `blockman/gui/` | 23.0 | UI assets, primary candidate for optimization. |
| `blockman/textures/` | 5.5 | Core textures. |
| `blockman/sky/` | 4.2 | Skybox assets. |
| `blockman/engine/` | 2.1 | Core engine logic. |
| **Total** | **74.0** | **Within 100 MB budget.** |

## Perf findings
- **Draw Calls**: The `gui/` folder contains many small images. Consolidating these into larger texture atlases would reduce draw calls.
- **Texture Memory**: Current textures are standard formats. Converting to WebP could reduce the footprint of `blockman/textures/` and `blockman/gui/` by 20-30%.
- **Large Loops**: No new large loops identified in the core engine; gameplay logic remains stable.

## Safe deletions/compressions
- **Stale Reports**: Numerous `ai*-*.md` and `ai2-repro-*.md` files are present in `blockman/`. These are safe to archive or delete to clean up the workspace.
- **Backups**: `blockman/bedwars-whitebox.html.bak` is a stale backup and can be deleted.

## Open risks
- **Mobile Overflow**: While `touch-action:none` was applied to key elements, complex UI layouts in `gui/` may still cause overflow on very small viewports.
- **Asset Bloat**: The `gui/` folder is the largest contributor to the runtime footprint. Future rounds should prioritize atlas consolidation.

## Checks
- `du -sh blockman/`: Verified 74 MB total size.
- `grep -r "blockman-go-map-template" blockman/`: Verified no production code references the template.
- `find blockman/ -name "*.bak" -o -name "ai*-*"`: Identified stale files for cleanup.

**SAFE**
