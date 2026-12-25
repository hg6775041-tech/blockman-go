# Bug Report: BedWars Shop Mobile Overflow

- **Title**: BedWars Shop Mobile Overflow and Tap Target Size
- **Severity**: P0
- **Owner**: AI-4 (UI)
- **Where**: `blockman/bedwars.html`
- **Repro**:
  1. Open `blockman/bedwars.html` in a mobile viewport (e.g., 360x640).
  2. Open the shop modal.
  3. Observe that the shop content (`.slist`) does not scroll correctly within the modal, and purchase buttons (`.buy`) are smaller than 44px, making them difficult to tap on mobile.
- **Expected**: The shop modal should have a scrollable area for items, and all interactive buttons should be at least 44x44px.
- **Actual**: The shop modal overflows the screen or is clipped, and buttons are too small for reliable mobile interaction.
- **Confidence**: High
