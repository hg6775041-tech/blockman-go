# Bug Repro 4: HUD Scale and Viewport Overflow on Landscape Mobile (800x360)

- **Title**: Header and HUD element overlapping in landscape mobile viewports
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/parkour.html`, `blockman/games.html`
- **Repro**:
  1. Open `blockman/parkour.html` in browser viewport 800x360 (landscape mobile).
  2. Observe top score/timer HUD or pause/restart buttons.
  3. Elements overlap or push outside safe boundaries due to fixed pixel heights (`px`) instead of `vh`/`vw` or CSS media queries.
- **Expected**: Responsive HUD scaling gracefully across portrait and landscape mobile viewports.
- **Actual**: HUD buttons overlap game canvas controls on 800x360 landscape layout.
- **Confidence**: High
