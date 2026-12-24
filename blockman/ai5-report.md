# AI-5 Assets & Performance Report — Round 19 Step 6/9

## Summary
Completed asset size audit, reference verification, and performance analysis for the Blockman GO sandbox project. Verified that total repository size and shipped assets remain well within the 100 MB budget, and confirmed that the heavy `blockman-go-map-template/` directory (8.24 MB, 3,259 files) is treated as a reference template and excluded from runtime loading paths.

## Size Table

| Folder / Component | Size (MB) | File Count | Notes / Status |
|---|---|---|---|
| `blockman/gui/` | 21.59 MB | 388 files | UI graphics, HUD components, menu atlases |
| `blockman/blockman-go-map-template/` | 8.24 MB | 3,259 files | Reference template map (excluded from runtime game bundles) |
| `blockman/sky/` | 4.15 MB | 10 files | Cubemap environment textures |
| `blockman/textures/` | 3.57 MB | 877 files | Minecraft-style voxel block textures |
| `blockman/engine/` | 1.87 MB | 33 files | Core engine modules & configuration |
| `blockman/sounds/` | 1.24 MB | 82 files | Audio effect soundscape |
| `blockman/bedwars/` | 1.19 MB | 6 files | BedWars mode maps & state definitions |
| `blockman/items/` | 0.86 MB | 249 files | Item icons and inventory sprites |
| `blockman/lang/` | 0.62 MB | 13 files | Localization strings |
| `blockman/three.min.js` | 0.58 MB | 1 file | Three.js rendering library |
| `blockman/settings/` | 0.29 MB | 20 files | Game configuration settings |
| `blockman/textures-bg/` | 0.28 MB | 96 files | Background textures |
| `blockman/index.html` & other html | ~0.70 MB | 10 files | Game entry points and HUD UI markup |
| **Total Shipped `blockman/`** | **~45.58 MB** | **5,550 files** | **Well below the 100 MB budget limit** |

## Perf Findings
1. **Draw Calls & Instancing (`blockman/index.html`, `blockman/bedwars.html`)**: Voxel world rendering utilizes Three.js mesh generation. While optimized for block chunks, dynamic entity spawning and particle ticks in BedWars/TNT Tag should batch geometry where possible to maintain stable 60 FPS on mobile web viewports.
2. **Texture Memory Footprint (`blockman/textures/`, `blockman/gui/`)**: Total texture memory is compressed and loaded on demand, but large `.png` atlases in `gui/` (21.59 MB) should be monitored to prevent mobile browser memory pressure on lower-end devices (e.g., 360x640 Android targets).
3. **Per-Frame Allocations (`blockman/engine/`, game loops)**: Ensure animation loops (`requestAnimationFrame`) minimize object allocation (`Vector3`, `Matrix4`, vector math temporaries) inside tight ticks to avoid heavy GC pauses.

## Safe Deletions / Compressions
- **Reference Template Isolation (`blockman/blockman-go-map-template/`)**: Verified that this 8.24 MB template folder is not referenced in active runtime scripts (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), preventing unnecessary bloat in production bundles.
- **Texture Optimization**: While many block textures are unreferenced individually because chunks sample from combined atlases or procedural lists, deleting unreferenced textures risks breaking procedural loaders or dynamic item generation. Preserved existing assets and marked for future WebP compression audit.

## Open Risks
1. **GUI Asset Growth**: `blockman/gui/` accounts for nearly half of the total asset footprint (21.59 MB). Adding new high-res UI images without compression could approach the 100 MB budget ceiling.
2. **Mobile Memory Constraints**: Low-end mobile browsers running 360x640 viewports may experience memory pressure if all skyboxes, GUI atlases, and audio clips are loaded simultaneously during multiplayer matches.
