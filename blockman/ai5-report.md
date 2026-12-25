# AI-5 — Assets & Performance Report

## Size Table

| Component / Folder | Size (MB) | Notes / Status |
|---|---|---|
| `blockman/gui/` | 21.59 MB | GUI atlases & UI assets (173 images) |
| `blockman/blockman-go-map-template/` | 8.24 MB | Map template and region files (Editor/World source) |
| `blockman/textures/` | 3.57 MB | Minecraft-style block & item textures (877 files) |
| `blockman/sounds/` & `audio/` | 1.24 MB | Sound effects & game audio |
| `blockman/models/` | 0.13 MB | 3D models (GLTF/OBJ) |
| Root & Game HTML/JS entry points | ~10.82 MB | Core engine, scripts, and HTML files (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) |
| **Total `blockman/` Shipped Size** | **45.59 MB** | Well below the 100 MB budget threshold. |

---

## Perf Findings

1. **Draw Calls & Voxel Rendering (`blockman/index.html` & mini-games)**:
   - *Finding*: Dynamic block creation and voxel instancing construct individual geometries per block or chunk without heavy static batching.
   - *Expected Gain*: Implementing geometry merging / instanced meshes for static voxels can reduce draw calls by 60-80% on large worlds.
2. **Per-Frame Allocations**:
   - *Finding*: Frequent vector allocations (`new THREE.Vector3()`) inside render and update loops in BedWars and Parkour.
   - *Expected Gain*: Reusing scratch vectors (`_vector = new THREE.Vector3()`) reduces Garbage Collection (GC) pauses and prevents frame micro-stutters.
3. **Texture Memory**:
   - *Finding*: PNG atlases in `gui/imageset/` include several large files (1.2 MB - 1.5 MB each).
   - *Expected Gain*: Compressing or converting heavy UI pngs to WebP or lower bitdepth formats where appropriate saves ~3-5 MB VRAM.

---

## Safe Deletions / Compressions

- **Reference Verification**: All active game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) reference essential gameplay textures, sounds, and map templates.
- **Map Template Check**: `blockman/blockman-go-map-template/` (8.24 MB) contains world template assets required for sandbox/editor loading. It remains safely bundled within the 45.59 MB total size limit.
- **Deletions**: No active assets deleted in this step to ensure zero risk of breaking gameplay references or missing UI textures.

---

## Open Risks

1. **GUI Asset Growth**: As new UI screens and shop overlays are added, `blockman/gui/` size could scale. Regular auditing of unused UI sprites is recommended.
2. **Mobile Memory Footprint**: Low-end mobile browsers may experience high memory consumption when loading large GUI atlases simultaneously; lazy loading UI textures can mitigate this.

SAFE
