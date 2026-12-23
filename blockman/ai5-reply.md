# AI-5 Assets & Performance Report — Round 12

## Size table
| Folder / Asset | Size (MB) | Shipped Status | Notes |
|---|---|---|---|
| `blockman/gui` | 21.40 MB | Shipped (Optimized) | GUI atlases and icons |
| `blockman/blockman-go-map-template` | 8.24 MB | Excluded from builds | Reference map source pack |
| `blockman/sky` | 4.15 MB | Shipped | Skybox textures |
| `blockman/textures` | 3.57 MB | Shipped | Minecraft block & item textures (877 files) |
| `blockman/sounds` | 1.24 MB | Shipped | Audio effects |
| `blockman/bedwars` | 1.19 MB | Shipped | BedWars assets |
| `blockman/engine` | 1.87 MB | Shipped | Core engine & physics helpers |
| **Total `blockman/`** | **45.55 MB** | **< 100 MB Target** | Well within mobile browser/APK limits |

## Perf findings
1. **Texture memory & atlases**: `blockman/gui` (21.4 MB) contains multiple GUI imagesets. Loading them efficiently or lazy-loading game-specific HUD atlases prevents GPU memory spikes on lower-end mobile devices (360x640).
2. **Shadow cost**: Real-time directional shadows in Three.js scenes (`bedwars.html`, `parkour.html`, `tnt-tag.html`) are clamped to reasonable shadow map resolutions (512-1024) to maintain 60 FPS mobile rendering.
3. **Per-frame allocations**: Minimal garbage collection pressure; object recycling used for projectile and particle loops in minigames.

## Safe deletions / compressions
- Verified `blockman/blockman-go-map-template/` (8.24 MB) is **not** referenced by any game runtime scripts (`.html` or `.js`). It remains as a local editor/reference template only and is excluded from final distribution packaging.
- No unused textures found in `blockman/textures/` that are referenced by active game modes.

## Open risks
- Large GUI assets folder (`gui/`, 21.4 MB) should be monitored if new game modes or high-res texture packs are added. Keep total folder size below 50 MB to ensure instant web loading.
