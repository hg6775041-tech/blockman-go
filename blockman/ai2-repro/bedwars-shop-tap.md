# Bug Repro: BedWars Shop Scroll and Item Selection Tap Target

## Description
In `blockman/bedwars.html`, the in-game shop modal item list can be difficult to tap accurately on small mobile touchscreens (under 44px item height) and lacks smooth scrolling on touch devices.

## Repro Steps
1. Open `blockman/bedwars.html` on a mobile viewport (360x640).
2. Open the shop dialog.
3. Attempt to tap specific upgrade items.

## Expected vs Actual
- **Expected:** Each shop item row has at least 44px height and responsive touch feedback.
- **Actual:** Compact layout causes mis-taps on mobile viewports.

## Severity & Owner
- **Severity:** P2
- **Owner:** AI-4 (UI)
- **Confidence:** Medium
