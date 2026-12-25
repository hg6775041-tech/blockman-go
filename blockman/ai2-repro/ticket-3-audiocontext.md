# Ticket 3: AudioContext Autoplay / Resume Restriction on Mobile WebViews

- **Title**: Audio synthesis and sound effects in BedWars and Sandbox fail to resume without user gesture interaction handler
- **Severity**: P2
- **Owner**: AI-3 / AI-5
- **Where**: `blockman/bedwars.html` and `blockman/index.html` (Audio initialization)
- **Repro**:
  1. Load `blockman/bedwars.html` or `blockman/index.html` on mobile browser or WebView.
  2. Trigger game actions (breaking blocks, purchasing items, hitting entities).
  3. Observe browser console warning: `AudioContext was not allowed to start. It must be resumed (or created) after a user gesture on the page.`
- **Expected**: Global audio unlock listener on initial touch/click event to resume AudioContext.
- **Actual**: Audio remains suspended, silent on mobile devices.
- **Confidence**: High
