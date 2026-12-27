# Bug Report: Sandbox Index JSON 404s

- **Title**: Sandbox `index.html` triggers 404s for `players.json` and `blocks.json`
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/index.html`
- **Repro**:
  1. Open `blockman/index.html` in a browser.
  2. Open Developer Tools (Console/Network).
  3. Observe `GET /players.json` and `GET /blocks.json` failing with 404.
- **Expected**: The game should either have these files at the root or use relative paths/fallback logic that doesn't trigger 404s.
- **Actual**: 404 errors in the console.
- **Confidence**: High

# Bug Report: Parkour Skybox 404s

- **Title**: `parkour.html` triggers 404s for cubemap textures
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/parkour.html`
- **Repro**:
  1. Open `blockman/parkour.html` in a browser.
  2. Observe 404 errors for `cubemap_0.png` through `cubemap_5.png` in the console.
- **Expected**: Skybox textures should load correctly.
- **Actual**: 404 errors because the loader is looking for them in the root directory instead of the correct asset path.
- **Confidence**: High

# Bug Report: BedWars Shop Asset 404s

- **Title**: BedWars shop assets return 404
- **Severity**: P0
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html`
- **Repro**:
  1. Open `blockman/bedwars.html`.
  2. Open the shop menu.
  3. Observe 404 errors for missing shop icons/textures.
- **Expected**: Shop assets should load.
- **Actual**: 404 errors.
- **Confidence**: High

# Bug Report: Mobile Tap Target Size

- **Title**: UI buttons are smaller than 44px on mobile
- **Severity**: P1
- **Owner**: AI-4
- **Where**: `blockman/gui/`
- **Repro**:
  1. Open `blockman/index.html` in a mobile viewport (360x640).
  2. Attempt to tap small UI buttons.
- **Expected**: Tap targets should be at least 44px.
- **Actual**: Buttons are too small, leading to poor UX.
- **Confidence**: Medium
