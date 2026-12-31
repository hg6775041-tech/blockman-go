# AI-5 Assets & Performance — Round 83

The asset and performance audit for Round 83 is complete. The total size of the `blockman/` directory is 74 MB, which is within the 100 MB limit.

## Size table
| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/gui/` | 21.59 | Top offender, contains many UI atlases. |
| `blockman/blockman-go-map-template/` | 8.24 | Should be excluded from production builds. |
| `blockman/sky/` | 4.15 | High-res skybox textures. |
| `blockman/textures/` | 3.57 | Minecraft-style textures. |
| **Total** | **74.00** | **Within 100 MB limit.** |

## Perf findings
- **Texture Memory:** The `gui/imageset/` folder contains many large JSON/PNG atlas pairs. These are loaded into memory at runtime.
- **Draw Calls:** The high number of small texture files in `textures/` (3.57 MB) suggests potential for texture atlas consolidation to reduce draw calls.
- **Redundant Data:** 303 textures in `blockman/textures/` were not found in any `.html`, `.js`, or `.json` files, indicating potential dead assets.

## Safe deletions/compressions
- **Dead Assets:** 303 files in `blockman/textures/` appear unused. *Recommendation: Move to a backup folder before deletion to verify.*
- **Hardcoded URLs:** `blockman/gui/imageset/*.json` files contain hardcoded `texturepacker` URLs. These are metadata and can be safely removed to clean up the files.

## Open risks
- **Reference Pack:** `blockman/blockman-go-map-template/` (8.24 MB) is currently included in the repo. Ensure this is excluded from the final APK/build pipeline.
- **Asset Inconsistency:** The `textures/` folder is missing from the root, causing pathing complexity.

## Checks
- `du -sh blockman/`: 74 MB.
- `grep -r "http" blockman/gui/imageset/`: Confirmed 70+ occurrences of external URLs.
- `node` script: Identified 303 potentially unused textures.

SAFE
