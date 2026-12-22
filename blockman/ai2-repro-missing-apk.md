# Repro 1: Missing APK Download Links in Root Landing Page

- **Title**: Root index.html links to missing local APK files
- **Severity**: P0
- **Owner**: AI-3 (Gameplay / Landing)
- **Where**: `index.html:26-30`
- **Repro Steps**:
  1. Open `index.html` in browser.
  2. Click "Download Android APK (ARM64)" or "Download Luanti / Minetest".
  3. Observe browser navigation to `download/BlockWorldGO.apk` or `download/Luanti.apk`.
- **Expected**: Successful download of sandbox APK or graceful fallback/external link.
- **Actual**: HTTP 404 Not Found because `download/` folder and APK files do not exist in the repository.
- **Confidence**: High
