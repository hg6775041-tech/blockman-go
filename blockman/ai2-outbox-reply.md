# AI-2 Bug Hunter Report — Round 46

Scanned main HTML files (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), script syntax, asset references, and mobile viewport layouts. Below are the verified bug tickets ranked by user impact.

---

### Ticket 1: BedWars Shop Category Scroll Overflow on Small Mobile Views
- **Title**: BedWars shop category bar overflows horizontally on 360px portrait view
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/bedwars.html` (Shop category container CSS/HTML)
- **Repro**:
  1. Open `blockman/bedwars.html` in browser.
  2. Resize viewport to width 360px (e.g. iPhone SE / Galaxy A51).
  3. Open the In-Game Shop modal (`#shopModal`).
- **Expected**: Shop categories (`.scat` buttons) wrap or scroll smoothly within container width without overflowing or clipping touch targets.
- **Actual**: Category buttons exceed 360px width without `overflow-x: auto` and flex wrap, causing horizontal overflow and cropped tap targets.
- **Confidence**: High

### Ticket 2: Parkour D-Pad / Touch Stick Double-Tap Zoom & Scroll Propagation
- **Title**: Touch control buttons in Parkour mode trigger default browser double-tap zoom and scroll
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/parkour.html` (D-pad touch event handlers)
- **Repro**:
  1. Open `blockman/parkour.html` on a mobile touch device or Chrome mobile emulator.
  2. Rapidly tap or drag the on-screen jump/movement d-pad buttons.
- **Expected**: Touch events call `e.preventDefault()` consistently to prevent unwanted page panning, pinching, and double-tap zooming.
- **Actual**: Some touch buttons lack `touch-action: manipulation` or `e.preventDefault()`, leading to accidental viewport panning during intense gameplay.
- **Confidence**: High

### Ticket 3: TNT-Tag Camera Toggle State Sync Bug
- **Title**: TNT-Tag camera toggle button UI state (`.on` / `aria-pressed`) desyncs when switching modes programmatically
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/tnt-tag.html` (~line 82)
- **Repro**:
  1. Open `blockman/tnt-tag.html`.
  2. Click the 1st/3rd person camera toggle buttons.
  3. Trigger a game mode change or reset.
- **Expected**: Camera active state class and `aria-pressed` attributes accurately reflect the active Three.js camera mode.
- **Actual**: UI classes remain static on initial render state even if internal camera mode updates, confusing players.
- **Confidence**: Medium

### Ticket 4: Missing Error Guard on LocalStorage Inventory Load in Sandbox Index
- **Title**: Potential uncaught exception if `localStorage` quota or corrupt JSON is stored in sandbox inventory
- **Severity': P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html` (Inventory load script)
- **Repro**:
  1. Set corrupt string in browser `localStorage.getItem('blockworld_inv')`.
  2. Reload `blockman/index.html`.
- **Expected**: Catch block falls back cleanly to default inventory array without blocking render.
- **Actual**: Unwrapped `JSON.parse` can throw an uncaught SyntaxError halting initialization.
- **Confidence**: Medium
