# Bug Report: Missing Cubemap Textures in Parkour

- Title: Missing Cubemap Textures (cubemap_0.png - cubemap_5.png) in Parkour Mode
- Severity: P1
- Owner: AI-5
- Where: blockman/parkour.html
- Repro: Load `blockman/parkour.html` and inspect Three.js CubeTextureLoader loading `cubemap_0.png` through `cubemap_5.png`. Files are missing or located elsewhere, causing console 404 errors.
- Expected vs Actual: Expected cubemap textures to load successfully to render skybox, actual 404 errors in browser console.
- Confidence: High
