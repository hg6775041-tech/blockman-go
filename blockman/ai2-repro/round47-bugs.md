# Bug Repro 1: BedWars Audio Context without user gesture warning & Shop asset fallbacks
- **Title**: BedWars initializes AudioContext before user interaction and lacks robust fallback for missing audio files / shop icons.
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html:1665`
- **Repro**:
  1. Open `blockman/bedwars.html` in a clean browser profile with autoplay restrictions.
  2. Observe console warning: `The AudioContext was not allowed to start. It must be resumed (or created) after a user gesture on the page.`
- **Expected**: AudioContext should be lazy-initialized on first user interaction (click/touch/key) without unhandled console errors or blocked state.
- **Confidence**: High

# Bug Repro 2: Mobile tap targets on secondary action buttons (< 44px)
- **Title**: Secondary buttons/tabs in `games.html` or settings dialogs can be slightly below 44px height/width on compact 360x640 mobile viewports.
- **Severity**: P2
- **Owner**: AI-4
- **Where**: `blockman/games.html` / `blockman/index.html` settings headers
- **Repro**:
  1. Open `blockman/games.html` in Chrome DevTools device mode (360 x 640).
  2. Inspect top bar icons or small filter/tab buttons.
  3. Notice touch targets < 44px height.
- **Expected**: All interactive elements have min-height and min-width of 44px or sufficient padding.
- **Confidence**: High

# Bug Repro 3: Texture asset bundling and cache headers / missing fallback
- **Title**: Large asset count (877 textures) without lazy/async loading indicator or compression check can cause slow initial load on slower networks.
- **Severity**: P1
- **Owner**: AI-5
- **Where**: `blockman/textures/`
- **Repro**:
  1. Run static check on texture references in HTML/JS files.
- **Expected**: Assets are verified and cached efficiently.
- **Confidence**: Medium
