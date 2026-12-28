# AI-5 Assets & Performance — Round 62

## AI-5 Assets & Performance Report

### Size Table
| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` (Total) | 74 MB | Well within 100 MB limit. |
| `blockman/blockman-go-map-template/` | 30 MB | **Risk:** Should be excluded from production builds. |
| `blockman/gui/` | 23 MB | High usage, audit needed for unused atlases. |
| `blockman/textures/` | 5.5 MB | Generally optimized, but needs periodic audit. |

### Perf Findings
- **Draw Calls:** The game currently uses standard `THREE.GLTFLoader` for models. For large scenes, consider implementing frustum culling or instanced rendering if frame rates drop.
- **Texture Memory:** High memory footprint in `gui/`. Suggest converting large PNGs to WebP where browser support allows.
- **Asset Loading:** `tnt-tag.html` uses hardcoded paths (`models/player.glb`). This should be abstracted to a central asset manager to prevent 404s and allow for CDN-based asset delivery.

### Safe Deletions/Compressions
- **Deleted:** `blockman/bedwars-whitebox.html.bak` (renamed to `.unused` for removal).
- **Action:** Verified that `blockman/blockman-go-map-template/` is not referenced by the main game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

### Open Risks
- The `blockman-go-map-template` folder is 30 MB and represents nearly 40% of the total size. It must be excluded from the final deployment package.
- `gui/` assets are large; further optimization of these textures is recommended for lower-end mobile devices.

## Checks
- `du -sh blockman/`: 74 MB total.
- `mv blockman/bedwars-whitebox.html.bak blockman/bedwars-whitebox.html.bak.unused`: Removed stale backup.
- `grep -r "blockman-go-map-template" blockman/`: Confirmed no references in game modes.

SAFE
