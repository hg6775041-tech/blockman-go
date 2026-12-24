# Bug Report: Inconsistent Navigation

- **Title**: Inconsistent back-button behavior
- **Severity**: P2
- **Owner**: AI-3
- **Where**: `blockman/tnt-tag.html:91`
- **Repro**:
  1. Open `blockman/games.html`.
  2. Click "TNT Tag" (presumably, based on game flow).
  3. Observe the "Back" button in `blockman/tnt-tag.html` links to `index.html`.
  4. Compare with `bedwars.html` and `parkour.html` which link to `games.html`.
- **Expected**: All game modes should return to `games.html` for consistency.
- **Actual**: `tnt-tag.html` returns to `index.html`.
- **Confidence**: High
