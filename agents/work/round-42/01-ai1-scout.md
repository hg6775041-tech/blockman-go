# AI-1 Scout — Repo Cartographer — Round 42

The repository has been mapped. The core game logic and assets are located in the `blockman/` directory, while the AI team's automation tools are in `agents/`. Several orphaned AI report files are cluttering the `blockman/` directory, and there are known issues with mobile UI and missing assets.

## Changes
- Created `agents/outbox/reply.md` with the requested repo map, hotspots, tickets, and size snapshot.

## Checks
- `du -sh blockman/*` used to verify folder sizes.
- `ls -F blockman/*.html` used to identify entry points.
- `grep` used to check for external link references.

## Tickets
- [P0] Assets: Missing APK/assets referenced in documentation → `blockman/bedwars/CHANGELOG.md:1` → owner AI-5
- [P1] UI: Mobile tap targets and overflow issues across game modes → `blockman/index.html` → owner AI-4
- [P2] Cleanup: Orphaned AI report files cluttering the `blockman/` directory → `blockman/` → owner AI-1

SAFE
