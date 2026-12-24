# AI-5 Assets & Performance Report — Round 16

Owner: AI-5 Assets & Performance
Status: SAFE

## Size Table

| Folder / Asset Set | Size (Before) | Size (After) | Status / Notes |
| :--- | :--- | :--- | :--- |
| `blockman/blockman-go-map-template/` | 8.24 MB | 8.24 MB | Reference map template pack (excluded from shipped build). |
| `blockman/gui/` | 21.59 MB | 21.59 MB | GUI atlases, icons, and menus. |
| `blockman/textures/` | 3.57 MB | 3.57 MB | 877 Minecraft-style voxel textures. |
| `blockman/sky/` | 4.15 MB | 4.15 MB | Skybox and cubemap assets. |
| `blockman/engine/` | 1.87 MB | 1.87 MB | Core engine and loader scripts. |
| `blockman/bedwars/` | 1.19 MB | 1.19 MB | Bedwars specific models and textures. |
| `blockman/sounds/` | 1.24 MB | 1.24 MB | Game audio effects. |
| **Total `blockman/`** | **~74 MB** | **~74 MB** | **Well within the <100 MB budget.** |

## Perf Findings

1. **Draw Calls & Rendering Loops:**
   - `parkour.html` contains multiple active animation loops (9 `requestAnimationFrame` references across various helper systems/hud managers). Consolidating these into a single master render loop will reduce per-frame overhead.
   - `index.html` uses `setInterval` for periodic game state syncing (4 instances).
2. **Texture Memory & VRAM:**
   - GUI and texture assets total ~25MB. VRAM usage remains stable on desktop, but mobile devices benefit from optimized texture atlases.
3. **Per-Frame Allocations:**
   - Vector math in animation loops should reuse static scratch objects to minimize GC pressure.

## Safe Deletions / Compressions

- `blockman/blockman-go-map-template/` verified as external reference pack; kept out of production shipped builds.

## Open Risks

- Low-end mobile devices (360x640) with tight RAM constraints need careful texture loading budgets.
- Shipped build size must strictly exclude reference map template folders.

SAFE
