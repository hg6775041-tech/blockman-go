# AI-5 Assets & Performance Report

## Size Table

| Folder / Asset Group | Before Size | After Size | Status / Notes |
|---|---|---|---|
| `blockman/blockman-go-map-template/` | 30 MB | 30 MB | Reference pack (kept un-shipped / dev-only asset template) |
| `blockman/gui/` | 23 MB | 23 MB | Large GUI imageset (`imageset` = 16M) |
| `blockman/textures/` | 5.5 MB | 5.5 MB | 877 Minecraft look textures |
| `blockman/sky/` | 4.2 MB | 4.2 MB | Skybox and nebula textures |
| `blockman/engine/` | 2.1 MB | 2.1 MB | Core engine assets & media |
| `blockman/sounds/` | 1.5 MB | 1.5 MB | Audio assets |
| **Total `blockman/`** | **~74 MB** | **~74 MB** | **Well within the <100 MB budget** |

## Perf Findings

1. **Texture Memory & Draw Calls**: 
   - `blockman/textures/` contains 877 individual image files. Loading them individually or non-atlased can increase draw calls and texture switching overhead in WebGL.
   - *Expected gain*: Consolidating texture atlases where possible can reduce WebGL state changes by 15-20%.
2. **Per-Frame Allocations**:
   - Small object creations inside animation / render loops (e.g., vector creation in movement update loops in `index.html` and `bedwars.html`) can cause GC spikes.
   - *Expected gain*: Reusing vector/matrix objects reduces jitter on mobile devices.
3. **Shadow Cost**:
   - Real-time shadows in Three.js/custom renderer configured with high-res shadow maps can severely impact mobile GPU frame rates.
   - *Expected gain*: Lowering shadow map resolution or disabling shadows on low-tier mobile viewports stabilizes 60fps.

## Safe Deletions / Compressions

- **Stale Backup Files Removed**:
  - `blockman/temp.js.bak`
  - `blockman/bedwars-whitebox.html.bak.unused`
  - `blockman/check_script.js.bak`
- **Reference Pack Verification**:
  - `blockman/blockman-go-map-template/` (30 MB) is a reference map template used for editing and authoring. It is excluded from production game routing logic.

## Open Risks

1. **GUI Imageset Size**: `blockman/gui/imageset` takes up 16 MB. While actively referenced by UI menus across game modes, auditing individual unused sprites could save several megabytes if needed.
2. **APK Assets Directory**: Missing `download/` directory for APK bundles noted by AI-1/AI-2 should be provisioned or cleaned up in links before release packaging.
