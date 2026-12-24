# Repro 1: Parkour Missing Cubemap Asset 404s
- **Title**: Parkour cubemap textures return 404
- **Severity**: P1
- **Owner**: AI-5 (Assets) / AI-3 (Gameplay)
- **Where**: `blockman/parkour.html` (referencing `cubemap_0.png` through `cubemap_5.png` as absolute/relative path mismatch)
- **Repro**:
  1. Run `node blockman/ai2-scan.js`
  2. Observe output: `[404 Asset Reference] blockman/parkour.html: cubemap_1.png -> blockman/cubemap_1.png`
- **Expected**: Cubemap textures load successfully from valid paths or fallback gracefully.
- **Actual**: 404 Not Found on texture loader for skybox cubemaps.
- **Confidence**: High
