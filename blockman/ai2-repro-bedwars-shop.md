# Repro 2: BedWars Shop & Upgrade Touch Tap Target Overflow on Mobile

- **Title**: BedWars shop modal buttons and item grid undersized for mobile touch (under 44px)
- **Severity**: P1
- **Owner**: AI-4 (UI / Mobile)
- **Where**: `blockman/bedwars.html` (shop UI rendering)
- **Repro Steps**:
  1. Open `blockman/bedwars.html` in viewport 360x640 (Chrome DevTools mobile emulation).
  2. Click the Shop button.
  3. Attempt to tap item purchase buttons or team upgrade buttons.
- **Expected**: Tap targets are at least 44x44px with clear spacing to avoid misclicks.
- **Actual**: Shop buttons and item slots are tightly packed (<32px height), leading to frequent missed taps and overlap on small screens.
- **Confidence**: High
