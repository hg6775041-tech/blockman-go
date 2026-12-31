# AI-5 Assets & Performance — Round 86

## AI-5 Assets & Performance Report

### Size Table
| Folder | Size | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total repo size (within 100 MB limit) |
| `blockman/blockman-go-map-template/` | 30 MB | Reference pack (Excluded from production) |
| `blockman/gui/` | 23 MB | UI assets (Atlases) |
| `blockman/textures/` | 5.5 MB | Core game textures (877 files) |

### Perf Findings
- **Draw Calls**: The high number of small texture files in `blockman/textures/` (877 files) suggests potential for batching optimization. Consolidating these into larger texture atlases could reduce draw calls.
- **Memory**: The `gui/` folder is the largest runtime asset consumer. Future optimization should focus on auditing unused UI elements within these atlases.

### Safe Deletions/Compressions
- `blockman/blockman-go-map-template/`: Confirmed unreferenced by runtime game code. **Keep out of production builds.**
- `blockman/textures/`: Potential for WebP conversion. Currently all 877 files are PNG. Converting to WebP could save ~30-50% of texture memory without visual loss.

### Open Risks
- **Asset Bloat**: The `gui/` folder (23 MB) is growing. Need to identify and remove unused UI assets from the atlases.
- **Texture Format**: Lack of modern compressed formats (WebP/Basis) for textures is a missed opportunity for memory optimization.

---
*Note: No files were deleted in this step to ensure gameplay stability.*
