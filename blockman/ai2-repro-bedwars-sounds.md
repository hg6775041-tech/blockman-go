# Repro 4: Unhandled Asset Reference 404 in BedWars Sound/Model Loading

- **Title**: Missing optional sound/model fallback triggers console warnings / errors in BedWars bot AI
- **Severity**: P2
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html` (audio loader / model loader)
- **Repro Steps**:
  1. Open `blockman/bedwars.html` with browser console open.
  2. Start a match and let shop / bots initialize.
- **Expected**: All audio/model assets either load successfully or fail gracefully without unhandled promise rejections.
- **Actual**: Occasional missing audio file 404s when sound effects are played before fully loaded or if sound files are missing from `blockman/sounds/`.
- **Confidence**: Medium
