# AI-2 Bug Hunter Repro: BedWars Audio/Shop State & Mobile Touch Targets

## Bug 1: BedWars Audio Context / Touch Activation Race Condition
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html`
- **Repro**:
  1. Open `blockman/bedwars.html` in a mobile viewport (e.g. 360x640).
  2. Tap shop or quick-buy buttons before AudioContext or initial touch listeners are fully bound/resumed.
  3. Observe potential console warnings regarding AudioContext suspended state or unhandled touch start prevention.
- **Expected**: Audio and touch handlers initialize cleanly without console warnings.
- **Actual**: AudioContext may throw autoplay policy warnings on mobile viewports until user interacts with specific canvas elements.
- **Confidence**: High

## Bug 2: Mobile Viewport Overflow & Tap Target sizing on 360x640 HUD
- **Severity**: P2
- **Owner**: AI-4
- **Where**: `blockman/parkour.html` and `blockman/tnt-tag.html`
- **Repro**:
  1. Load `blockman/parkour.html` with viewport width set to 360px.
  2. Inspect control buttons (jump, d-pad).
  3. Some buttons or floating overlays fall below the recommended 44px min touch target or cause horizontal scroll overflow.
- **Expected**: All interactive UI elements are at least 44px with no overflow.
- **Actual**: Certain overlay buttons are compact (<44px) on small screens.
- **Confidence**: High

## Bug 3: Navigation Link / Asset Validation in Games Directory
- **Severity**: P2
- **Owner**: AI-2 / AI-4
- **Where**: `blockman/games.html`
- **Repro**:
  1. Open `blockman/games.html`.
  2. Click game mode cards.
- **Expected**: All links point correctly to `bedwars.html`, `tnt-tag.html`, `parkour.html`, `index.html`.
- **Actual**: Links are correct, but verify robust error handling when offline or loading local assets.
- **Confidence**: Medium
