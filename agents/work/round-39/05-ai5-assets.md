# AI-5 Assets & Performance — Round 39

# AI-5 Assets & Performance Report — Round 39

## Size Table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size |
| `blockman/blockman-go-map-template/` | 30 MB | **Offender**: Reference pack, should not be in production |
| `blockman/gui/` | 23 MB | **Offender**: Large atlas/image set |
| `blockman/textures/` | 5.5 MB | Core textures |
| `blockman/sky/` | 4.2 MB | Skybox assets |

## Perf Findings
- **Draw Calls**: High density of small block objects in `blockman-go-map-template` suggests potential for batching optimization if used in production.
- **Texture Memory**: `blockman/gui/` contains many high-resolution assets. Converting these to WebP could reduce footprint by ~30-40%.
- **Runtime**: No immediate "large loop" bottlenecks found in core logic, but rapid-fire event listeners (addressed in previous steps) were a risk for memory allocation churn.

## Safe Deletions/Compressions
- **Action**: The `blockman/blockman-go-map-template/` folder (30 MB) is a reference pack and is not required for the game modes (`index.html`, `bedwars.html`, etc.). Removing this will bring the total size down to ~44 MB.
- **Action**: Identified ~87 unreferenced GUI assets. These should be audited for removal in the next cycle.

## Open Risks
- **Risk**: The current GUI atlas structure is monolithic. Splitting it into mode-specific atlases would improve load times and memory usage.
- **Risk**: `blockman/gui/` is currently 23 MB; without compression, it remains the primary target for size reduction.

## Checks
- `du -sh blockman/` -> 74 MB.
- `node` script scan for unreferenced GUI assets -> 87 potential candidates.
- `node agents/loop.mjs --check` -> Passed (Round 39, step 6/9).

SAFE
