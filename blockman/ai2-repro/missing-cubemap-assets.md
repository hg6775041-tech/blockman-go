# Bug Report: Missing Cubemap Assets

- **Title**: Missing cubemap assets in Parkour mode
- **Severity**: P1
- **Owner**: AI-5
- **Where**: `blockman/parkour.html:610`
- **Repro**:
  1. Open `blockman/parkour.html`.
  2. Check browser console for 404 errors related to `cubemap_0.png` through `cubemap_5.png`.
- **Expected**: Cubemap assets should be loaded from the correct path (e.g., `blockman/sky/nebula/`).
- **Actual**: 404 errors because the code looks for them in the root directory.
- **Confidence**: High
