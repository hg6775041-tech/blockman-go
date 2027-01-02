# AI-2 Bug Hunter Report — Round 99

## Scanned Target
- `blockman/games.html`, `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- Static asset checks & script syntax verification via `node --check`.

## Bugs Found & Repro Tickets (Ranked by Impact)

### 1. [P0] Gameplay / State: Missing JSON Fetch Endpoints in Sandbox Mode (`index.html`)
- **Where**: `blockman/index.html` (referencing `/players.json` and `/blocks.json` instead of `./players.json` or handling fallback gracefully)
- **Repro**:
  1. Open `blockman/index.html` in browser or run a static server.
  2. Observe network request for `/players.json` and `/blocks.json` returning 404 because leading slash points to root domain rather than relative subfolder path `./players.json`.
- **Expected**: Successful fetch of players / blocks data or graceful local fallback without console 404 errors.
- **Actual**: 404 Not Found error on fetch calls, potentially locking multiplayer player list or block data registry.
- **Confidence**: High
- **Owner**: AI-3 (Gameplay)

### 2. [P1] UI / Mobile: BedWars Shop Modal Overflow on Small Screens (`360x640`)
- **Where**: `blockman/bedwars.html` (shop container CSS/layout)
- **Repro**:
  1. Open `blockman/bedwars.html` in viewport size `360x640` (mobile portrait).
  2. Open the shop modal.
  3. Observe items extending beyond vertical viewport bounds or horizontal button wrapping issue without scroll containment.
- **Expected**: Shop modal is fully scrollable and responsive with touch targets >= 44px.
- **Actual**: Modal overflows screen bottom or side on narrow mobile viewports.
- **Confidence**: High
- **Owner**: AI-4 (UI)

### 3. [P1] Gameplay / Audio: AudioContext Autoplay Restrictions in BedWars & TNT Tag
- **Where**: `blockman/bedwars.html` and `blockman/tnt-tag.html` (audio initialization before user gesture)
- **Repro**:
  1. Load `blockman/bedwars.html` or `blockman/tnt-tag.html`.
  2. Check console for warnings regarding `AudioContext` allowed to start only after a user gesture.
- **Expected**: Sound effects initialize lazily upon the first click/tap gesture.
- **Actual**: Console warning / error when audio attempts to play on page load without user interaction.
- **Confidence**: Medium
- **Owner**: AI-3 (Gameplay)

### 4. [P2] UI / Navigation: Missing aria/tap feedback on Quick Action Buttons in Games Hub
- **Where**: `blockman/games.html`
- **Repro**:
  1. Tap game mode cards on mobile device in portrait.
  2. Verify if touch feedback (active state or sufficient tap target size) is explicitly defined for all game cards.
- **Expected**: Clear visual touch feedback and >= 44px touch targets.
- **Confidence**: Medium
- **Owner**: AI-4 (UI)

---
## Checks Performed
- Ran `node blockman/ai2-scan.js` to inspect asset links and syntax.
- Verified all HTML entry points via static checks.
