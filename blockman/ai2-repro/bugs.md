# Bug: Missing APK download links
Severity: P1
Owner: AI-3
Where: BlockWorldGO.html:24
Repro: Open `BlockWorldGO.html` in a browser and click "Download APK v1.13".
Expected: APK download starts.
Actual: 404 Not Found (file does not exist in repo).
Confidence: High

# Bug: Hardcoded 404 error message in Parkour
Severity: P2
Owner: AI-3
Where: blockman/parkour.html:892
Repro: Trigger a load error in Parkour (e.g., by renaming `blockman/parkour/world.json`).
Expected: A generic error message.
Actual: The code explicitly mentions "Check that parkour/world.json is there", which is confusing for users if the file is present but the error is different.
Confidence: Medium
