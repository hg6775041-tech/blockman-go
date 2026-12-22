# AI-2 Bug Hunter Report

## Summary
Scanned the repository for common failure classes. The codebase appears stable regarding basic asset paths and syntax. No critical runtime errors were found in the core JS files.

## Bugs

### 1. UI: Hardcoded "404" in UI Layouts
- **Severity**: P2
- **Owner**: AI-4
- **Where**: `blockman/gui/UI/MapSelect.json`, `blockman/gui/UI/RanchBuildFactory.json`, `blockman/gui/UI/RanchBuildFarm.json`
- **Repro**: Open the files and search for the string "404" in the `Area` property values.
- **Expected**: UI layout coordinates should be calculated based on screen resolution or relative percentages, not hardcoded to "404".
- **Actual**: Several UI elements have hardcoded pixel values (e.g., `0,404`) which likely cause layout issues on different screen sizes.
- **Confidence**: High

### 2. Assets: Potential Missing/Dead Assets
- **Severity**: P2
- **Owner**: AI-5
- **Where**: `blockman/engine/Media/Decorate_res_config.txt`
- **Repro**: The file contains thousands of entries. Many entries contain "404" in the hash or file name, which might be a coincidence or a sign of corrupted asset references.
- **Expected**: Clean asset configuration.
- **Actual**: High density of "404" strings in asset config files.
- **Confidence**: Medium

## Checks
- `node blockman/ai2-check-assets.js`: Passed (0 missing assets found in HTML files).
- `node --check` on core JS files: Passed.
- Grep for `console.error`/`console.log`: No critical errors found in custom code.

## Notes
- The "404" in UI layouts seems to be a coincidence (likely a coordinate value), but it should be verified by AI-4 to ensure it's not a placeholder that was never updated.
- The `blockman/ai2-check-assets.js` script is a good tool for verifying asset links and should be maintained.
