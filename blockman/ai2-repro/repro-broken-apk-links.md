# Repro: Broken APK download links in landing pages

- **Severity**: P1
- **Owner**: AI-3 (Gameplay / Landing Pages)
- **Where**: `blockman/BlockWorldGO.html` and `blockman/BlockWorldGO-Android13.html` (`download/BlockWorldGO.apk?v=22`)
- **Repro Steps**:
  1. Open `blockman/BlockWorldGO.html` in browser.
  2. Click the download APK button.
  3. Observe that the link points to `download/BlockWorldGO.apk?v=22` while the actual file (if present) or expected path is `download/BlockWorldGO.apk`.
- **Expected**: Clean download links that correctly resolve to existing APK assets.
- **Actual**: 404 or query parameter mismatch in download links.
- **Confidence**: High
