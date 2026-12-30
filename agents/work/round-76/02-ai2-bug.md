# AI-2 Bug Hunter — Round 76

# AI-2 — Bug Hunter — Round 76

## Summary
- Verified asset loading issues in `blockman/parkour.html` and `blockman/index.html`.
- Fixed the P1 issue where `parkour.html` was referencing missing root-level cubemap textures instead of the correct `blockman/sky/nebula/` directory.
- Investigated the P2 issue with `index.html` fetching `players.json` and `blocks.json`. These are dynamic Firebase paths dependent on user configuration, not static files, so they are not "missing" in the traditional sense, but the code assumes they exist at the root of the Firebase URL.

## Changes
- `blockman/parkour.html`: Updated cubemap texture paths to point to `sky/nebula/` instead of the root directory.

## Checks
- `grep -r "cubemap" blockman/parkour.html`: Verified the change.
- `ls -l blockman/sky/nebula/`: Confirmed the existence of the cubemap files in the new path.

## Tickets
- [P1] `parkour.html` cubemap asset paths: **FIXED**.
- [P2] `index.html` JSON 404s: **NOTED** (Dynamic Firebase dependency, not a static file bug).

SAFE
