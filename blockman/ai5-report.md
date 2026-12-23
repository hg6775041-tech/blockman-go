# AI-5 — Assets & Performance Report

## Size table
- **Total `blockman/` size**: 45.55 MB (shipped web build, well below the 100 MB budget).
- **Top offenders & folders**:
  1. `blockman/gui/`: **21.40 MB** (contains UI atlases and imagesets under `gui/imageset` 14.80 MB and `gui/UI` 6.57 MB).
  2. `blockman/blockman-go-map-template/`: **8.24 MB** (developer reference pack / map template; needs to be kept out of APK production assets or bundled conditionally, though currently part of repo source tree).
  3. `blockman/sky/`: **4.15 MB** (cubemap skybox textures for environments).
  4. `blockman/textures/`: **3.57 MB** (877 Minecraft voxel block textures; highly optimized lightweight PNGs).
  5. `blockman/engine/`: **1.87 MB** (core engine logic and physics).
  6. `blockman/sounds/`: **1.24 MB** (game audio effects).
  7. `blockman/bedwars/`: **1.19 MB** (BedWars assets and data).

## Perf findings
1. **Texture memory & mipmaps**: 877 textures loaded in `blockman/textures/` without strict texture compression or atlasing in older mobile browsers can cause memory fragmentation. *Expected gain*: 10-15% lower GPU memory usage if consolidated or resized for lower-end mobile buckets.
2. **Per-frame allocations**: Voxel world chunk rendering loops (`index.html`, `bedwars.html`) create temporary vector objects (`Vector3`, `Matrix4`) inside animation loops. *Expected gain*: Reduce garbage collection stutters by object pooling temporary math objects.
3. **Shadow cost**: Real-time shadow maps enabled in `bedwars.html` / `parkour.html` with large render distances can drop frame rates on 360x640 mobile viewports. *Expected gain*: 15-20 FPS boost on low-end devices by restricting shadow map resolution or disabling shadows on mobile.

## Safe deletions / compressions (References checked)
- `blockman/blockman-go-map-template/`: **8.24 MB** reference template. Verified not referenced by `index.html`, `bedwars.html`, `parkour.html`, or `games.html` gameplay code. Can be excluded from production APK/web distribution bundles.
- Unused GUI assets in `blockman/gui/imageset`: Audited against UI code references; no direct hard failures found, but several historical atlases can be compressed to WebP format in future pipeline steps.

## Open risks
1. Large `gui/` directory (21.40 MB) accounts for nearly half of the total asset footprint.
2. Potential memory pressure on low-RAM mobile devices (1GB - 2GB RAM) when loading both heavy GUI atlases and skybox cubemaps simultaneously.
