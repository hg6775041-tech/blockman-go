# Repro: Heavy Asset Volume & Orphaned Docs

- **Severity**: P2
- **Owner**: AI-5 (Assets/Perf) & AI-7 (Release)
- **Where**: `blockman/gui/` (21.59 MB) and root markdown report files (`blockman/ai*-report.md`)
- **Repro Steps**:
  1. Run `node blockman/ai1-check-all-links.js` or inspect directory tree sizes.
  2. Observe large footprint in `blockman/gui/` and accumulated report files.
- **Expected**: Optimized assets and clean repository root without clutter.
- **Actual**: Cluttered documentation and heavy GUI assets.
- **Confidence**: High
