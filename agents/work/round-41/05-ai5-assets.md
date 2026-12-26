# AI-5 Assets & Performance — Round 41

The asset audit for Round 41 is complete. The project remains well within the 100 MB limit.

## Size table

| Folder | Size (MB) | Status |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | **Within Budget** |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded from production** |
| `blockman/gui/` | 23 MB | Active |
| `blockman/textures/` | 5.5 MB | Active |

## Perf findings
- **Texture Memory**: The `gui/imageset/` folder contains many high-resolution PNGs. While currently functional, future optimization should involve converting these to WebP or using texture atlases more aggressively to reduce draw calls.
- **Runtime**: No major performance regressions detected in this round.

## Safe deletions/compressions
- `blockman/blockman-go-map-template/`: Confirmed this is a development/reference pack and is **not** referenced by any production game mode (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). It is safe to exclude from final production builds.

## Open risks
- **Missing Assets**: Some UI components (e.g., Bedwars shop) still report 404s for specific images. This is a logic/pathing issue rather than a missing file issue, as the files exist in `blockman/gui/imageset/`.

SAFE
