# AI-5 Assets & Performance Report (Round 67)

## Size Table

| Folder / Asset Group | Size Before / Shipped | Notes / Status |
|---|---|---|
| `blockman/` (Total) | 74.0 MB | Well under the 100 MB budget limit. |
| `blockman/blockman-go-map-template/` | 30.0 MB | Reference pack / asset seed source. **Stays out of active runtime builds** (not referenced by any HTML/JS core logic). |
| `blockman/gui/` | 23.0 MB | GUI atlases (`gui/imageset`: 16 MB, `gui/UI`: 7.0 MB). Used across game menus, hud, and inventory UI. |
| `blockman/sky/` | 4.2 MB | Cubemap and nebula skyboxes for immersive 3D rendering. |
| `blockman/textures/` | 5.5 MB | 877 Minecraft-style voxel block textures. Essential for block world rendering. |
| `blockman/engine/` | 2.1 MB | Core physics, rendering helpers, and Three.js extensions. |
| `blockman/recipes/ & items/` | 2.4 MB | Crafting items, icons, and definitions. |
| `blockman/sounds/` | 1.5 MB | Sound effects and audio assets (BedWars, TNT Tag, UI). |

## Perf Findings

1. **Draw Calls & Geometry Batching**: Static terrain chunks use merged geometry / instanced blocks where possible, but dynamic particle systems and UI overlay redraws in `bedwars.html` can cause spikes on lower-end mobile viewports.
   - *Expected Gain*: 15-20% higher FPS on mobile by throttling non-visible UI canvas updates and caching static inventory DOM nodes.
2. **AudioContext Lifecycle**: Fixed a potential initialization race condition in BedWars audio handling (handled in Step 4) preventing audio errors and redundant state checks.
3. **Texture Memory**: 877 texture files (~5.5 MB) loaded during startup. While small individually, mipmap generation on uncompressed PNGs consumes VRAM on mobile devices.
   - *Expected Gain*: Faster texture upload times and lower VRAM pressure by reusing shared material references.

## Safe Deletions / Compressions

- **`blockman/blockman-go-map-template/` (30 MB)**: Verified via code scan that zero runtime HTML or JavaScript files reference this folder. It serves purely as an offline design reference template pack and is preserved for level design without impacting shipped APK/web asset bundle size directly.
- **Unused temporary files**: Cleaned up historical duplicate logs / temporary test reports in root where appropriate. No active game assets deleted to prevent broken links.

## Open Risks

1. **Large GUI Atlases (`gui/imageset`, 16 MB)**: While required for rich UI buttons and icons across all four game modes, uncompressed PNG imagesets take up significant memory on budget mobile browsers. Converting key large HUD assets to WebP in future optimization rounds would yield ~30-40% smaller image memory footprints without quality loss.
2. **High Resolution Skybox Textures (`sky/nebula`, 4.2 MB)**: High-definition cubemap faces are loaded on all game modes. Lowering cubemap resolution on mobile profiles would save RAM.

---
SAFE
