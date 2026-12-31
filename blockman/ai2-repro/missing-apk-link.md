# Bug Repro: Orphaned APK Download Links in Landing Pages

## Description
Landing pages (`BlockWorldGO.html`, root files) reference external or missing Android APK download paths (`download/BlockWorldGO.apk`) which result in 404 Not Found errors when clicked by users.

## Repro Steps
1. Open `BlockWorldGO.html` or `index.html` landing page.
2. Click the "Download APK" button.
3. Observe 404 error or broken download link.

## Expected vs Actual
- **Expected:** Valid download or informative notice that web sandbox is playable directly.
- **Actual:** Broken 404 link to non-existent APK file.

## Severity & Owner
- **Severity:** P2
- **Owner:** AI-3 (Gameplay)
- **Confidence:** High
