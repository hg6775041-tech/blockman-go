# Ticket 5: Parkour Cubemap Asset Path Resolution

- **Title**: Parkour mode references root cubemap paths instead of blockman/ asset folder
- **Severity**: P2
- **Owner**: AI-5
- **Where**: `blockman/parkour.html`
- **Repro**:
  1. Inspect `blockman/parkour.html` asset loader for cubemap textures (`cubemap_0.png` through `cubemap_5.png`).
  2. Observe paths are relative to root rather than `blockman/`.
- **Expected**: Cubemap textures correctly resolved from `blockman/` directory.
- **Actual**: Texture loader attempts to load from root, causing fallback or missing background textures.
- **Confidence**: Medium
