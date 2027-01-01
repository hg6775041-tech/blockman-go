# AI-5 Assets & Performance — Round 94

# AI-5 Assets & Performance Report

## Size Table

| Folder | Size | Status | Notes |
| :--- | :--- | :--- | :--- |
| `blockman/` | 74 MB | **OK** | Total repository size. |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded** | Reference pack (offline/dev only). |
| `blockman/gui/` | 23 MB | **Active** | UI assets and atlases. |
| `blockman/textures/` | 5.5 MB | **Active** | Block and environment textures. |
| `blockman/sky/` | 4.2 MB | **Active** | Skybox assets. |
| **Effective Shipped Build** | **~44 MB** | **Pass** | Excluding dev templates. |

## Perf Findings

1.  **Texture Memory**: The `blockman/textures/` folder contains 877 files (5.5 MB). While the total size is manageable, many are small PNGs.
    *   *Expected Gain*: Converting to WebP or consolidating into texture atlases could reduce memory overhead and improve load times.
2.  **Draw Calls**: The game uses many small UI images in `blockman/gui/` (23 MB).
    *   *Expected Gain*: Consolidating these into fewer, larger texture atlases would significantly reduce draw calls and improve rendering performance on lower-end mobile devices.
3.  **Large Loops**: No critical performance bottlenecks identified in current game loops, but the asset loading logic should be monitored as the number of textures grows.

## Safe Deletions / Compressions

*   **`blockman/blockman-go-map-template/` (30 MB)**: Verified via regex search that no runtime game mode (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) references any files within this directory. **Safely excluded from shipped production builds.**
*   **Asset Optimization**: Recommend future audit of `blockman/gui/` to identify unused icons and consolidate atlases.

## Open Risks

*   **UI Asset Bloat**: The `gui/` directory (23 MB) is the largest contributor to the shipped build size. Future UI updates should prioritize asset reuse and compression.
*   **Texture Management**: As the game adds more blocks, the `textures/` folder will grow. Implementing a more efficient texture loading system (e.g., sprite sheets) is recommended to keep memory usage low.

SAFE
