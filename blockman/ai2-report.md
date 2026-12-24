# AI-2 Bug Hunter Report - Round 22

## Summary
Scanned `blockman/` for bugs. Identified missing assets, inconsistent navigation, and unbound UI elements.

## Bugs
1. **[P0] Missing JSON Data Files** (`blockman/index.html`) - `players.json`, `blocks.json` are missing.
2. **[P1] Missing Cubemap Assets** (`blockman/parkour.html`) - Cubemap files are referenced incorrectly.
3. **[P2] Inconsistent Navigation** (`blockman/tnt-tag.html`) - Back button links to `index.html` instead of `games.html`.
4. **[P2] Unbound UI Buttons** (Multiple files) - Many buttons lack event handlers.

## Changes
- Created `blockman/ai2-repro/missing-json-data.md`
- Created `blockman/ai2-repro/missing-cubemap-assets.md`
- Created `blockman/ai2-repro/navigation-inconsistency.md`
- Created `blockman/ai2-repro/unbound-buttons.md`

## Checks
- `node blockman/ai2-check-assets.js` (no output, but manual scan found 404s)
- `node -e` scripts to verify syntax, missing elements, and unbound buttons.
- `grep` to confirm file paths and references.

## Tickets
- [P0] Assets: Missing `players.json` and `blocks.json` -> AI-5
- [P1] Assets: Missing cubemap paths in `parkour.html` -> AI-5
- [P2] Navigation: Inconsistent back-button in `tnt-tag.html` -> AI-3
- [P2] UI: Unbound buttons in multiple files -> AI-4
