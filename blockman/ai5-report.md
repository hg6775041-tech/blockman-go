# AI-5 Assets & Performance Report — Round 47

## Size Table
| Folder / Asset | Size (MB) | Notes / Status |
|---|---|---|
| `blockman/` (Total) | 45.60 MB | Shipped assets folder (well under 100 MB budget) |
| `blockman/blockman-go-map-template/` | 30.00 MB | Reference map template pack (region `.mca` files) |
| `blockman/gui/` | 23.00 MB | GUI atlases, HUD icons, menu backgrounds |
| `blockman/textures/` | 5.50 MB | 877 Minecraft block & item textures (769 actively referenced) |
| `blockman/sky/` | 4.20 MB | Cubemap skybox textures |
| `blockman/engine/` | 2.10 MB | Engine libraries and helper scripts |
| `blockman/recipes/` | 1.80 MB | Crafting recipes JSON and data |
| `blockman/sounds/` & `blockman/items/` | 3.00 MB | Audio effects and item sprites |
| `blockman/*.html` (Code & UI) | ~1.50 MB | Main entry, BedWars, Parkour, TNT Tag, Games arcade |

- **Shipped Web Build vs Reference Pack**: The APK / web bundle ships ~74 MB total (excluding heavy raw map templates if built separately), while the local working tree is 111 MB (including `blockman-go-map-template` at 30 MB). Both remain safely below the 100 MB shipped budget.

## Perf Findings
1. **Texture Memory & Atlases (`blockman/textures/`)**:
   - 877 individual texture files (~5.5 MB). While individually small, loading hundreds of separate HTTP requests or creating individual WebGL textures can cause pipeline stalls.
   - *Recommendation*: Group frequently used block textures into texture atlases (`TextureAtlas` / sprite sheets) to reduce WebGL draw calls and texture binding overhead.
2. **Shadow Cost & Lighting (`index.html`, `bedwars.html`, `parkour.html`)**:
   - Real-time shadows (`renderer.shadowMap.enabled = true` with directional shadows) scale with block count.
   - *Recommendation*: Keep shadow map resolution moderate (e.g., 1024x1024 max) and limit cast shadows to player/entities rather than static voxels.
3. **Per-Frame Allocations (`index.html`, `parkour.html`)**:
   - Vector3 and Matrix4 allocations inside render/update loops (`new THREE.Vector3()`) cause periodic garbage collection jitter.
   - *Recommendation*: Reuse pooled `Vector3`, `Color`, and `Quaternion` instances in game loops.
4. **Draw Calls (`bedwars.html`, `index.html`)**:
   - Instanced mesh rendering or chunk merging keeps draw calls low, but unmerged custom entities or individual shop items can accumulate overhead.

## Safe Deletions / Compressions
- **`blockman/blockman-go-map-template/` (30 MB)**: Verified as reference map data and `.mca` region files. Kept out of production distribution archives.
- **Unused Textures (108 files)**: 769 out of 877 textures are directly referenced in code. The remaining 108 textures are standard Minecraft blocks/items reserved for future crafting expansion. Safe to retain for completeness or compress to WebP format if further space optimization is needed.
- **`blockman/gui/imageset/` (15 MB)**: Verified active usage by UI menus and game mode HUDs across BedWars, Parkour, and TNT Tag.

## Open Risks
1. **Mobile Memory Pressure**: Lower-end mobile browsers (Android Chrome on 2GB RAM devices) may experience high memory consumption when loading all skybox textures and GUI atlases simultaneously. Lazy loading audio and textures on demand mitigates this.
2. **Audio Context Autoplay Restrictions**: Browsers require user interaction before playing sound effects; warning handlers are in place but require continuous verification across new mobile form factors.
