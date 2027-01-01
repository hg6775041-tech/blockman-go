# AI-2 Bug Hunter Report - Round 94

## Summary
Scanned the repository for common failure classes. Identified two persistent "false positive" 404s in `index.html` and confirmed TODOs in the map template.

## Bugs

### 1. TODOs in map template
- **Title**: TODO comments in `triggers.bts`
- **Severity**: P2
- **Owner**: AI-3
- **Where**: `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts:376,391`
- **Repro**: `grep -n "TODO" blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts`
- **Expected**: Implementation of popup notifications and gold cube unlock logic.
- **Actual**: TODO comments remain.
- **Confidence**: High

### 2. False Positive 404s
- **Title**: `index.html` reports 404s for `players.json` and `blocks.json`
- **Severity**: P2
- **Owner**: AI-3
- **Where**: `blockman/index.html`
- **Repro**: `node blockman/ai2-scan.js`
- **Expected**: No 404s.
- **Actual**: `ai2-scan.js` reports 404s. Note: These are dynamic Firebase endpoints, not static files.
- **Confidence**: High

## Checks
- `node blockman/ai2-scan.js` -> Confirmed 404s for `players.json` and `blocks.json`.
- `grep -r "TODO" blockman/` -> Confirmed TODOs in `triggers.bts`.

## Notes
- The 404s are known false positives related to Firebase dynamic paths.
- The TODOs in `triggers.bts` are the only actionable bugs found.
