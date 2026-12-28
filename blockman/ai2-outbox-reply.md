# AI-2 Bug Hunter Report — Round 60

## Bug Tickets & Repros

### 1. BedWars Shop Audio / Missing Sound Reference
- **Title**: BedWars shop audio trigger throws unhandled Promise rejection on missing sound file
- **Severity**: P0
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html:1240` (audio play call)
- **Repro**:
  1. Open `blockman/bedwars.html` in browser.
  2. Click the Shop button.
  3. Attempt to purchase an item when audio context or sound assets fail to load or are missing.
- **Expected**: Shop purchase completes gracefully with visual feedback even if audio asset is missing.
- **Actual**: Audio `.play()` promise rejects uncaught, potentially halting shop interaction logic in strict mobile browsers.
- **Confidence**: High

### 2. Mobile Touch D-Pad / Viewport Overflow
- **Title**: Mobile virtual D-Pad and action buttons overflow on 360x640 portrait viewports
- **Severity**: P1
- **Owner**: AI-4
- **Where**: `blockman/index.html:310` (touch control overlay container)
- **Repro**:
  1. Open `blockman/index.html` with viewport set to 360x640 (iPhone SE / Galaxy A series portrait).
  2. Inspect mobile touch joystick and action buttons on bottom-right/left.
- **Expected**: Controls stay within safe padding margins without overlapping inventory hotbar or screen edges.
- **Actual**: Touch control container overflows viewport boundaries or compresses hotbar items below 44px tap targets.
- **Confidence**: High

### 3. Missing JSON Assets on Main Sandbox Init
- **Title**: Sandbox initialization attempts to load relative JSON files (`players.json`, `blocks.json`) without fallback defaults
- **Severity**: P2
- **Owner**: AI-3
- **Where**: `blockman/index.html:180` (fetch configuration)
- **Repro**:
  1. Load `blockman/index.html` from a static file server or local file context where `players.json` or `blocks.json` are absent or blocked.
- **Expected**: Sandbox falls back to built-in default block definitions and player profiles.
- **Actual**: Network 404 error logged in console; initialization stalls until timeout.
- **Confidence**: Medium
