# AI-2 Bug Hunter — Round 15

The Bug Hunter role has completed its scan. I have identified three main issues related to asset management and cross-game dependencies.

## Bugs Found
1. **Title**: Broken Asset Path in BedWars/Parkour UI
   - **Severity**: P1
   - **Owner**: AI-4
   - **Where**: `blockman/bedwars.html` and `blockman/parkour.html`
   - **Repro**: Open `bedwars.html` or `parkour.html` in a browser. The UI buttons rely on `parkour/bg/` assets, which is confusing and potentially fragile if `parkour/` is moved or if `bedwars/` needs its own assets.
   - **Expected**: Assets should be in a shared `gui/` or `assets/` directory, not hardcoded to a specific game mode's folder.
   - **Actual**: Cross-game dependency on `parkour/bg/`.
   - **Confidence**: High

2. **Title**: Inconsistent Sound Asset Structure
   - **Severity**: P2
   - **Owner**: AI-5
   - **Where**: `blockman/sounds/`
   - **Repro**: `ls -F blockman/sounds/` shows directories for all categories except `gold.mp3` which is a file.
   - **Expected**: Consistent structure (all directories or all files).
   - **Actual**: `gold.mp3` is an orphaned file in the root of `sounds/`.
   - **Confidence**: High

3. **Title**: Ambiguous Sky Asset Reference
   - **Severity**: P2
   - **Owner**: AI-5
   - **Where**: `blockman/sky/`
   - **Repro**: `ls -F blockman/sky/` shows `nebula` as a directory, but it is unclear if it is intended to be a single asset or a collection.
   - **Confidence**: Medium

## Checks
- `ls -F blockman/sounds/` confirmed `gold.mp3` is a file while others are directories.
- `grep -r "parkour/bg/" blockman/` confirmed `bedwars.html` and `parkour.html` depend on `parkour/bg/`.
- `ls -F blockman/sky/` confirmed `nebula` is a directory.

SAFE
