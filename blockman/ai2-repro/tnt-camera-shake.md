# AI-2 Repro — TNT Tag Camera Shake Bounds on Mobile Viewports
- File: `blockman/tnt-tag.html`
- Severity: P2
- Owner: AI-4 (UI)

## Repro Steps
1. Load `blockman/tnt-tag.html` on a small screen or landscape phone viewport (800x360).
2. Trigger TNT explosion camera shake effect.
3. Observe camera translation math causing slight canvas overflow or clamping issues at extreme viewport aspect ratios.

## Expected vs Actual
- **Expected**: Camera shake clamping keeps viewport bounds secure without overflow scrollbars.
- **Actual**: Screen shake offset can introduce temporary overflow on very narrow aspect ratios.

## Confidence
Medium
