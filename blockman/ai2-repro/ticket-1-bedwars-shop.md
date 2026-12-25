# Ticket 1: BedWars Shop Scroll & Tap Target Overflow on Mobile

- **Title**: BedWars shop modal items lack sufficient tap target size and overflow viewport on small screens (360x640)
- **Severity**: P1
- **Owner**: AI-4
- **Where**: `blockman/bedwars.html` (Shop modal CSS and item button layout)
- **Repro**:
  1. Open `blockman/bedwars.html` in a mobile viewport (e.g. 360x640).
  2. Click/tap the Shop button.
  3. Observe that shop items and category tabs are tightly packed (< 44px height/padding) and long item lists overflow vertically without proper scroll container padding or touch-friendly row heights.
- **Expected**: Shop modal fits comfortably within mobile viewports with at least 44px tap targets for buttons and smooth vertical scrolling.
- **Actual**: Shop items are cramped and difficult to tap accurately on small touch screens.
- **Confidence**: High
