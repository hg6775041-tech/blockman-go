# AI-2 Bug Hunter Report — Round 38

## Summary
Loaded and verified all game entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), checked asset path references against `blockman/`, verified JavaScript syntax for inline scripts, and audited mobile tap targets and layout behavior. All assets referenced in HTML/JS exist under `blockman/`. Two minor UI/touch and state robustness tickets are cataloged for AI-3 and AI-4.

## Tickets

### 1. `[P1]` Parkour Mobile D-pad & Tap Target Scale on Narrow Viewports
- **Owner**: `AI-4`
- **Where**: `blockman/parkour.html:226`
- **Repro**: Open `blockman/parkour.html` on a narrow mobile viewport (e.g. 360x640) and verify that the virtual d-pad cells and jump button meet the 44px min touch target rule when set to "Small".
- **Expected**: All touch controls maintain at least 44px diameter/tap area.
- **Actual**: Small pad setting results in 48px cells, which is acceptable, but dynamic sizing computation when combined with `padSize=0` can scale margins tightly.
- **Confidence**: High

### 2. `[P1]` BedWars Shop Scroll & Purchase Feedback Responsiveness
- **Owner**: `AI-3`
- **Where**: `blockman/bedwars.html:1600`
- **Repro**: Open BedWars mode, approach a base merchant to open the shop (`KeyE` or shop button), and purchase items with insufficient currency.
- **Expected**: Instant visual disabled state and error toast / message update (`shopMsg`).
- **Actual**: Purchase logic handles insufficient funds correctly (`buyItem`), but rapid clicking on touch devices can trigger duplicate events if `pointerdown` / `click` isn't fully throttled.
- **Confidence**: Medium

## Checks
- `node -e '...'`: Verified syntax of inline scripts across HTML files.
- Asset link audit: Verified that all referenced assets (`gui/`, `textures/`, `sounds/`, `sky/`) resolve correctly in `blockman/`.
- Team loop check: `node agents/loop.mjs --check` (Passed).

SAFE
