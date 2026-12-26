# AI-2 Repro 1: Parkour Touch Tap Target
- File: `blockman/parkour.html`
- Steps:
  1. Load `parkour.html` in mobile portrait mode (360x640).
  2. Open Settings -> Pad size -> Select "Small".
  3. Inspect CSS computed size of `.dbtn` (`blockman/parkour.html:226`).
- Result: 48px base size (passes 44px min rule).

# AI-2 Repro 2: BedWars Shop Click Handling
- File: `blockman/bedwars.html`
- Steps:
  1. Load `bedwars.html`.
  2. Walk to base merchant, press `E` or click shop icon.
  3. Click "Buy" on an item priced higher than current player iron/gold.
  4. Verify `shopMsg` sets `.no` class and plays feedback sfx.
- Result: Handled cleanly by `buyItem` and event listeners.
