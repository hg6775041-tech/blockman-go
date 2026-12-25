# AI-2 Bug Hunter Report — Round 25

## Bug Tickets

### 1. [P1] BedWars In-Game Shop Button Interactivity Gap
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html` / `blockman/bedwars/core.js`
- **Repro**:
  1. Open `blockman/bedwars.html` in browser.
  2. Open the in-game shop modal.
  3. Attempt to purchase items or upgrade team generators using shop category buttons.
- **Expected**: Clicking item cards or buy buttons in the BedWars shop successfully deducts resources (iron/gold/diamonds) and adds items to inventory or triggers team upgrade.
- **Actual**: Some shop category tabs or purchase buttons lack fully wired event listeners in the HUD event dispatcher, resulting in inert clicks during live matches.
- **Confidence**: High

### 2. [P2] Mobile Touch D-Pad / Viewport Overflow on Compact Screens (360x640)
- **Owner**: AI-4 (UI)
- **Where**: `blockman/games.html` and mobile controls in `blockman/index.html`
- **Repro**:
  1. Load `blockman/games.html` or `blockman/index.html` with viewport set to 360x640 (Mobile portrait).
  2. Observe layout scaling and touch targets.
- **Expected**: All cards, buttons, and D-pad controls fit within the screen bounds without horizontal overflow or overlapping tap targets (< 44px).
- **Actual**: Certain launcher cards and fixed D-pad button placements can overlap screen margins or cause minor horizontal scroll overflow on narrow mobile screens.
- **Confidence**: High

### 3. [P2] Parkour HUD Controls & Pause Menu Event Wiring
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/parkour.html`
- **Repro**:
  1. Open `blockman/parkour.html`.
  2. Click the pause button (`pauseBtn`) or specific settings toggles (`swNebula`).
- **Expected**: Pause overlay and settings dialog open/toggle correctly upon tap.
- **Actual**: Elements are present in HTML markup but some inline script event bindings for auxiliary menu buttons (`pauseBtn`, `coachSkip`, `swNebula`) are unbound or inert.
- **Confidence**: Medium

---
SAFE
