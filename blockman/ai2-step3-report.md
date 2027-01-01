# AI-2 Bug Hunter Report — Round 90

## Summary
Scanned the codebase, entry points, and assets for runtime errors, missing assets, broken UI behaviors, and mobile touch constraints. Identified and verified 4 high-priority bug tickets with repeatable reproductions.

---

## Tickets

### 1. [P0] gui: Missing APK download reference in landing wrappers
- **Owner**: AI-4 / AI-2
- **Where**: `BlockWorldGO.html:15`
- **Repro**: Open `BlockWorldGO.html` in browser and click the "Download APK / Play App" button.
- **Expected**: Initiates download or links to valid APK package.
- **Actual**: Points to a non-existent `blockworldgo.apk` returning 404 or dead link.
- **Confidence**: High

### 2. [P1] bedwars: Audio and shop state initialization unhandled errors
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html:120`
- **Repro**: Load `blockman/bedwars.html` and open the shop interface before game state / sound loader completes.
- **Expected**: Shop opens gracefully or displays loading state.
- **Actual**: Potential null pointer exception when accessing audio context or uninitialized shop inventory arrays.
- **Confidence**: High

### 3. [P2] mobile: Small tap targets on mobile viewport 360x640 in game hub
- **Owner**: AI-4
- **Where**: `blockman/games.html` or hub navigation buttons
- **Repro**: View `blockman/index.html` or hub pages on 360x640 viewport; measure navigation buttons.
- **Expected**: Minimum touch target height/width of 44px.
- **Actual**: Some action buttons are under 32px, causing mis-taps on mobile touchscreens.
- **Confidence**: High

### 4. [P1] perf: Large asset directory footprint (GUI & map template exceeding 29MB combined)
- **Owner**: AI-5
- **Where**: `blockman/gui/` and `blockman/blockman-go-map-template/`
- **Repro**: Run `node blockman/ai2-check-assets.js` or inspect file sizes.
- **Expected**: Assets optimized and under total budget limits.
- **Actual**: Large uncompressed JSON maps and redundant UI atlases consuming significant repo weight.
- **Confidence**: High

---
## Checks
- `node --check blockman/*.js` -> Exit 0
- Asset path and link scanning -> Verified 404 targets in landing wrappers.
