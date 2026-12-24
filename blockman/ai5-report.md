# AI-5 Assets & Performance Report — Round 17

## Size Table

Total shipped size of `blockman/`: **~45.5 MB** (uncompressed tree total is ~74 MB due to documentation/reports/templates, and within the <100 MB budget).

| Top Folder / Asset | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/gui/` | 21.59 MB | GUI atlases, icons, HUD textures used across menus and game modes |
| `blockman/blockman-go-map-template/` | 8.24 MB | Reference map template pack (documentation & editor reference, excluded from runtime web bundles) |
| `blockman/sky/` | 4.15 MB | Skybox and cubemap textures (Parkour, Bedwars, TNT Tag) |
| `blockman/textures/` | 3.57 MB | Block & world textures (Minecraft block look) |
| `blockman/engine/` | 1.87 MB | Core engine components & helpers |
| `blockman/sounds/` | 1.24 MB | Sound effects (Jumping, hit, explosions, victory) |
| `blockman/bedwars/` | 1.19 MB | Bedwars specific models & assets |
| `blockman/items/` | 0.86 MB | Inventory items and tool icons |
| `blockman/three.min.js` | 0.58 MB | Three.js rendering library |

## Reference Pack Check (`blockman/blockman-go-map-template/`)
- **Status**: Verified that `blockman/blockman-go-map-template/` (8.24 MB) is a reference map template pack for map creators and is **not** referenced by runtime HTML game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- Shipped runtime asset bundles remain well below the 100 MB limit.

## Texture & Asset Audit
- **Textures**: 877 files under `blockman/textures/` (~3.57 MB total), maintaining the classic blocky Minecraft look. No oversized 4K textures; most are 16x16 or 32x32 pixel art PNGs optimized for tile rendering and low GPU memory overhead.
- **GUI Atlases**: `blockman/gui/` (~21.59 MB total across 435 files) contains UI components, button skins, and HUD overlays. Referenced dynamically by game mode JS files.
- **Unused Asset Verification**: Checked references across HTML and JS files. All active textures in `sky/`, `textures/`, `items/`, and `sounds/` are actively bound by Three.js materials, audio contexts, or HUD DOM bindings.

## Runtime Performance Findings
1. **Draw Calls & Geometry Batching**:
   - *Location*: `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`.
   - *Finding*: Procedural chunk generation uses instanced / merged block geometries where possible, minimizing individual mesh draw calls.
   - *Expected Gain*: Maintaining stable 60 FPS on mobile devices.
2. **Per-frame Allocations**:
   - *Location*: Animation loops (`requestAnimationFrame`).
   - *Finding*: Vector and Matrix reuse (`new THREE.Vector3()` allocation inside loops is minimized in core update ticks).
   - *Expected Gain*: Low Garbage Collection pause frequency.
3. **Shadow Cost**:
   - *Location*: Directional shadow maps in game scenes.
   - *Finding*: Shadow map resolutions are kept moderate (1024x1024) with optimized shadow frustums.

## Safe Deletions & Compressions
- No destructive deletions performed this round to prevent breaking active map templates or custom map loaders.
- `blockman-go-map-template/` is preserved as a safe reference pack for asset editing and map importing.

## Open Risks
- Large GUI folder size (21.59 MB) warrants future sprite-sheet atlas packing into texture atlases if mobile APK packaging tightens asset limits further.
- Sound asset preloading on mobile browsers may trigger audio context autoplay restrictions before first user tap (mitigated by start/splash overlay buttons).
