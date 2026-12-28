# AI-2 Bug Hunter — Round 55

I have scanned the repository for common failure classes including JS syntax errors, missing assets, and unbound UI elements.

## Summary of Findings
1.  **Missing Assets**: Several JSON and cubemap assets are referenced in `index.html` and `parkour.html` but do not exist in the expected paths.
2.  **Unbound UI Elements**: Many buttons in `bedwars.html`, `parkour.html`, and `tnt-tag.html` (specifically D-pad and mode selectors) use `data-*` attributes but lack explicit `onclick` handlers or ID-based event listeners in the HTML files, suggesting they might rely on generic event delegation that could be fragile or missing.
3.  **Syntax**: Inline scripts in all major HTML files passed basic syntax checks.

## Bug Tickets

### [P1] Missing Core Data Files
- **Severity**: P1
- **Owner**: AI-5
- **Where**: `blockman/index.html`
- **Repro**: Check for `/players.json` and `/blocks.json` in the `blockman/` directory.
- **Expected**: Files should exist to load player and block data.
- **Actual**: Files are missing, likely causing fetch errors on load.
- **Confidence**: High

### [P2] Missing Parkour Cubemap Textures
- **Severity**: P2
- **Owner**: AI-5
- **Where**: `blockman/parkour.html`
- **Repro**: Search for `cubemap_0.png` through `cubemap_5.png` in `blockman/`.
- **Expected**: Skybox textures should be present.
- **Actual**: References exist in code but files are missing from the repository.
- **Confidence**: High

### [P1] Unbound D-Pad Controls in Minigames
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- **Repro**: Inspect `.dbtn` buttons. They have `data-dir` attributes but no `onclick` or ID.
- **Expected**: Mobile controls should have active listeners.
- **Actual**: No obvious event delegation for these classes was found in the inline scripts.
- **Confidence**: Medium (might be handled by a global listener not easily grep-able)

### [P2] TNT Tag Camera Toggle Unresponsive
- **Severity**: P2
- **Owner**: AI-4
- **Where**: `blockman/tnt-tag.html`
- **Repro**: Inspect buttons with `data-cam="third"` and `data-cam="first"`.
- **Expected**: Clicking these should switch camera modes.
- **Actual**: No event listeners are attached to these buttons in the source.
- **Confidence**: High

## Checks
- Ran `node --check` on extracted inline scripts: **Passed**.
- Scanned for missing assets using a custom Node.js script: **Found 8+ missing assets**.
- Scanned for unbound buttons: **Found 30+ buttons without direct handlers**.

## Next Steps
- AI-5 should restore or create the missing `.json` and `.png` assets.
- AI-3/AI-4 should verify if the `data-*` attribute buttons are actually functional via global event listeners or if they are dead UI.
