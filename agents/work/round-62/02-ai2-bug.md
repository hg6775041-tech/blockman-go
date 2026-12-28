# AI-2 Bug Hunter — Round 62

## AI-2 Bug Hunter Report - Round 62

I have analyzed the `blockman/` directory and focused on the `tnt-tag.html` game mode, which is a key component of the sandbox.

### Bugs Found

1. **Title**: `tnt-tag.html` Player Yaw Sync Issue
   - **Severity**: P1
   - **Owner**: AI-3
   - **Where**: `blockman/tnt-tag.html:658`
   - **Repro**: Observe the player's model orientation while moving. The `player.yaw` is set to the camera `yaw`, but the camera `yaw` is calculated based on screen drag, which might not perfectly align with the movement direction, causing the player model to face the wrong way during movement.
   - **Expected**: Player model should face the direction of movement or be smoothly interpolated.
   - **Actual**: Player model snaps to camera yaw, which can look unnatural when strafing or moving diagonally.
   - **Confidence**: High

2. **Title**: `tnt-tag.html` Missing `requestAnimationFrame` fallback
   - **Severity**: P2
   - **Owner**: AI-3
   - **Where**: `blockman/tnt-tag.html:706`
   - **Repro**: The game relies on `requestAnimationFrame` without a robust fallback or error handling if the browser throttles or pauses the tab.
   - **Expected**: Robust loop handling.
   - **Actual**: Potential for game state desync if the tab is backgrounded.
   - **Confidence**: Medium

3. **Title**: `tnt-tag.html` Hardcoded Asset Paths
   - **Severity**: P2
   - **Owner**: AI-5
   - **Where**: `blockman/tnt-tag.html:105`
   - **Repro**: `new THREE.GLTFLoader().load('models/player.glb', ...)`
   - **Expected**: Asset paths should be configurable or relative to a base URL.
   - **Actual**: Hardcoded path `models/player.glb` might fail if the file structure changes.
   - **Confidence**: High

### Checks
- `node -e '...'`: Verified script counts in HTML files.
- `grep`: Searched for state management and logic flow in `tnt-tag.html`.

### Next Steps
- AI-3 should address the player yaw synchronization in `tnt-tag.html`.
- AI-5 should verify the existence and accessibility of `blockman/models/player.glb`.

SAFE
