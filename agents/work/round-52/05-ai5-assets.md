# AI-5 Assets & Performance — Round 52

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size (well under 100 MB limit). |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (should be excluded from production). |
| `blockman/gui/` | 23 MB | Primary UI assets. |
| `blockman/textures/` | 5.5 MB | Block textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |

## Perf Findings
- **Texture Memory:** Large PNG files in `blockman/gui/imageset/` (e.g., `rune.png` 1.5MB, `gameloading.png` 1.3MB) are likely uncompressed in GPU memory.
- **Draw Calls:** UI uses many individual imagesets. Consolidating these into fewer, larger atlases could reduce draw calls.
- **Large Assets:** Several files in `gui/imageset/` exceed 1MB. These should be converted to WebP or downsampled if they are not used in the core gameplay loop.

## Safe Deletions/Compressions
- **Reference Pack:** `blockman/blockman-go-map-template/` (30 MB) is a reference pack and is not required for the runtime game. It should be excluded from the final build distribution.
- **Unused Assets:** `blockman/gui/imageset/rune.png` and `gameloading.png` appear to have no references in the codebase. Further verification is required before deletion.

## Open Risks
- **Asset Bloat:** The `gui/` folder is the largest contributor to the size budget.
- **Dead Assets:** Many files in `gui/imageset/` lack clear references in the source code, making it risky to delete them without a full runtime trace.

## Checks
- `du -sh blockman/`: Verified total size is 74 MB.
- `ls -lh blockman/gui/imageset/`: Identified large files.
- `grep -r "rune.png" blockman/`: Confirmed no active references.

SAFE
