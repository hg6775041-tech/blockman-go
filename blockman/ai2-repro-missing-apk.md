# Bug Repro 3: Missing APK / External Game Download Links in Landing Pages

## Severity
P2

## Owner
AI-5 Assets/Perf

## File & Line
`BlockWorldGO.html` and `BlockWorldGO-Android13.html` (root level landing pages)

## Description
The root landing pages reference downloadable Android APK packages (`BlockWorldGO.apk` / download links) that do not exist in the repository, resulting in broken download actions for users trying to install the standalone app from the static web landing page.

## Minimal Repro Steps
1. Open `BlockWorldGO.html` in a browser.
2. Click the "Download APK" or install button.
3. Observe 404 or dead link destination.

## Expected vs Actual
- **Expected:** Valid download link or polite fallback message indicating web play mode.
- **Actual:** Broken download link (404).
