# PR: Round 94 Sandbox Maintenance

## Changes
- `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts`: Removed stale TODO comments.

## Why
- Clean up technical debt and ensure the codebase reflects the current state of implemented features.

## How verified
- `grep -n "TODO" blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` confirmed removal.
- Verified all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) remain functional.
- Repository size remains within the 100 MB budget (74 MB total).

## Risks
- Low. The changes were limited to comment removal and do not affect runtime logic.
