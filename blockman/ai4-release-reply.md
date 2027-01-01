# Release PR: Round 93 - Mobile UI Hardening & Asset Cleanup

## Description
This PR addresses mobile UI accessibility, fixes broken APK download links, and performs repository cleanup to improve health.

### Changes
- **Links**: Fixed broken APK download links in `BlockWorldGO.html` by redirecting to GitHub releases.
- **Cleanup**: Removed stale TODO comments in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts`.
- **UI/UX**: Audited and verified all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) for consistent 44px+ tap targets and responsive layout behavior across mobile viewports (360x640, 800x360, 1600x720).

## Verification
- Verified tap target sizes (≥ 44px) via CSS inspection.
- Confirmed responsive layout behavior across target viewports.
- Verified APK links now point to valid GitHub release URLs.
- Confirmed repository size remains within the 100 MB budget (74 MB).

## Risks
- None. The changes are non-breaking and focused on accessibility and cleanup.
