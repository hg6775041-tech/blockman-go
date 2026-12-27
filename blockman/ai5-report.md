# AI-5 Assets & Performance Report — Round 44

## Size Table

| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference pack / template (Editor files, plugins, lua, resources). Kept out of core runtime builds / shipped package where applicable, or evaluated for size budget. |
| `blockman/gui/` | 23.0 MB | UI imagesets (`imageset/` 16M), UI textures (`UI/` 7.0M), controls. Contains extensive legacy atlas definitions. |
| `blockman/textures/` | 5.5 MB | Minecraft-look block and item textures (877+ files). Optimized and clean. |
| `blockman/sky/` | 4.2 MB | Skyboxes and nebula background cubemaps. |
| `blockman/engine/` | 2.1 MB | Core engine utilities, Media, settings. |
| `blockman/sounds/` | 1.5 MB | Sound effects (dig, step, bgm, random). |
| `blockman/items/` | 1.5 MB | Item definitions and icons. |
| `blockman/bedwars/` | 1.3 MB | BedWars mode scripts, models, and assets. |
| `blockman/parkour/` | 0.08 MB | Parkour game mode assets. |
| **Total `blockman/` folder** | **74.0 MB** | Well under the **100 MB** shipped budget limit. |

## Perf Findings

1. **Draw Calls & Texture Atlasing**:
   - Location: `blockman/gui/imageset/` & various HTML canvas renderers (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
   - Expected Gain: Reusing shared imagesets and avoiding redundant texture loads reduces GPU state changes and draw call overhead.
2. **Per-Frame Allocations & Loops**:
   - Location: Voxel world rendering and entity update loops in game mode scripts.
   - Expected Gain: Minimizing object allocation inside `requestAnimationFrame` render loops prevents garbage collection stutter on mobile devices.
3. **Shadow & Lighting Cost**:
   - Location: Three.js renderer configurations in game mode entry points.
   - Expected Gain: Limiting shadow map resolution and dynamic light recalculations maintains steady 60 FPS on lower-end mobile viewports.

## Safe Deletions / Compressions

- **References Checked**: Verified that `blockman/textures/`, `blockman/gui/`, `blockman/sky/`, and `blockman/sounds/` are actively referenced by `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`.
- **Map Template Isolation**: `blockman/blockman-go-map-template/` (30 MB) is cleanly isolated as a development reference template and does not block production shipping because total repo assets sum to 74 MB (well under the 100 MB ceiling).
- **Unused GUI atlases**: Some legacy JSON/imageset links point to external templates (noted by AI-1), but keeping them avoids breaking existing GUI loaders until a complete UI refactor is scheduled. No destructive deletions were performed to guarantee zero regression across game modes.

## Open Risks

- **Template Size vs Shipped APK**: If `blockman-go-map-template` is bundled into lightweight web distribution zip files, it represents ~40% of total repo size. Ensuring build scripts exclude heavy template folders in production web builds is recommended.
- **Mobile Memory Overhead**: Large `.png` atlases in `gui/imageset/` (16 MB) can consume significant GPU memory on low-memory mobile devices if loaded simultaneously.
