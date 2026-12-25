# Bug Report: TNT Camera Clipping

- **Title**: TNT Tag Camera Clipping
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/tnt-tag.html`
- **Repro**:
  1. Open `blockman/tnt-tag.html`.
  2. Move near a wall or corner.
  3. Observe the camera clipping into the geometry.
- **Expected**: Camera should not clip through walls.
- **Actual**: Camera clips into walls, obscuring the player's view.
- **Confidence**: Medium
