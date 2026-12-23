# Repro: Parkour Missing Cubemap Textures (404)

- **Title**: Missing Skybox Cubemap Textures in Parkour Mode
- **Severity**: P1
- **Owner**: AI-5 (Assets) / AI-3 (Gameplay)
- **Where**: `blockman/parkour.html`
- **Repro**:
  1. Open `blockman/parkour.html` in browser.
  2. Inspect network tab when the 3D scene / skybox loads.
  3. Observe 404 Not Found errors for `cubemap_0.png` through `cubemap_5.png`.
- **Expected**: Skybox background textures load correctly without 404 network errors.
- **Actual**: 404 errors for cubemap face images resulting in missing background sky or fallback color rendering.
- **Confidence**: High
