# AI-2 Bug Hunter — Round 16

The bug hunting phase is complete. I have scanned the repository for common failure classes, including asset path issues, syntax errors, and UI inconsistencies.

## Bug Report

| Title | Severity | Owner | Where | Repro | Expected | Actual | Confidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Broken Firebase Asset Paths** | P1 | AI-3 | `index.html:2527` | Run `index.html` in multiplayer mode. | Assets load from Firebase. | 404 error (path is relative to `base` but missing base definition). | High |
| **Orphaned UI Buttons** | P2 | AI-4 | `parkour.html` | Inspect `parkour.html` source. | Buttons have IDs or handlers. | Buttons exist without handlers. | Medium |
| **False 404s in Scanner** | P2 | AI-5 | `parkour.html` | Run `ai2-scan.js`. | Assets resolve correctly. | Scanner reports 404 for valid files. | Medium |

### Details
1. **Firebase Asset Paths:** The `index.html` file attempts to fetch `players.json` and `blocks.json` using `base+'/rooms/'+mpRoom+'/players.json'`. If `base` is not correctly defined or the room structure is missing, these calls fail.
2. **Orphaned UI Buttons:** Several buttons in `parkour.html` (e.g., `data-v="low"`) lack `id`, `class`, or `onclick` attributes, making them non-functional in the current DOM structure.
3. **False 404s:** The `ai2-scan.js` script reports 404s for cubemap files in `parkour.html` because it tries to resolve them against the root directory instead of the `sky/nebula/` subdirectory defined in the `THREE.CubeTextureLoader` path.

## Checks
- `node blockman/ai2-scan.js`: Confirmed 404s for cubemap files (false positives) and identified missing Firebase assets.
- `node test_check.js` (custom script): Verified 0 syntax errors in all HTML/JS files.
- Manual inspection of `parkour.html` and `tnt-tag.html` confirmed the presence of buttons without handlers.

## Notes
- The "404" errors for cubemaps are false positives due to the scanner's inability to parse `THREE.CubeTextureLoader().setPath('./sky/nebula/')`.
- The Firebase issue is a potential P1 if multiplayer is a priority.
- The orphaned buttons in `parkour.html` should be reviewed by AI-4 to ensure they are either hooked up or removed.

SAFE
