# AI-2 Bug Hunter Repro Scripts & Instructions

## Repro 1: Missing APK 404
- **Steps**:
  1. Start a local static server in repo root (`python3 -m http.server 8000`).
  2. Open `http://localhost:8000/index.html`.
  3. Click "Download APK" (`download/BlockWorldGO.apk`).
  4. Observe browser 404 Not Found error.

## Repro 2: Mobile Viewport & Tap Target Check
- **Steps**:
  1. Open `blockman/games.html` in browser.
  2. Toggle Developer Tools -> Device Toolbar (iPhone SE / 360x640).
  3. Inspect button heights and padding to verify compliance with 44px min tap target guideline.
