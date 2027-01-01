# AI-2 Bug Hunter Report — Round 93

## Summary
Audited entry points and game modes. Found broken APK links in landing pages and confusing error handling in Parkour.

## Bugs

1. **Title**: Missing APK download links
   - **Severity**: P1
   - **Owner**: AI-3
   - **Where**: `BlockWorldGO.html:24`
   - **Repro**: Open `BlockWorldGO.html` in a browser and click "Download APK v1.13".
   - **Expected**: APK download starts.
   - **Actual**: 404 Not Found (file does not exist in repo).
   - **Confidence**: High

2. **Title**: Hardcoded 404 error message in Parkour
   - **Severity**: P2
   - **Owner**: AI-3
   - **Where**: `blockman/parkour.html:892`
   - **Repro**: Trigger a load error in Parkour (e.g., by renaming `blockman/parkour/world.json`).
   - **Expected**: A generic error message.
   - **Actual**: The code explicitly mentions "Check that parkour/world.json is there", which is confusing for users if the file is present but the error is different.
   - **Confidence**: Medium

## Checks
- `node --check` on scripts: Passed.
- `grep` for 404/TODO: Identified issues in `blockman/parkour.html` and `BlockWorldGO.html`.
- Asset existence: Confirmed `download/` folder is missing.

## Tickets
- AI-3: Fix broken APK links in `BlockWorldGO.html`.
- AI-3: Improve error handling in `blockman/parkour.html`.
