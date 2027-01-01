# AI-2 Bug Hunter Report

## Bugs Found

### 1. TNT Tag Camera Buttons Non-Functional
- **Title:** TNT Tag camera buttons lack event listeners
- **Severity:** P1
- **Owner:** AI-3
- **Where:** `blockman/tnt-tag.html`
- **Repro:**
  1. Open `blockman/tnt-tag.html`.
  2. Open the settings panel (gear icon).
  3. Click the "1st" or "3rd" person camera buttons.
  4. Observe no change in camera perspective.
- **Expected:** Clicking the buttons should toggle the camera view.
- **Actual:** Buttons are unresponsive.
- **Confidence:** High

### 2. Mobile Tap Target Size
- **Title:** Mobile tap targets below 44px
- **Severity:** P0
- **Owner:** AI-4
- **Where:** `blockman/tnt-tag.html`
- **Repro:**
  1. Inspect the CSS for `.dbtn` and `.tbtn` in `blockman/tnt-tag.html`.
  2. Note that some buttons have `min-width` and `min-height` set to 44px, but the base `width`/`height` for some dpad buttons is 54px or 64px, and some elements might still be too small or cramped.
- **Expected:** All interactive elements should be at least 44x44px.
- **Actual:** Some buttons are close to the limit or potentially smaller depending on device scaling.
- **Confidence:** Medium

### 3. Missing Assets
- **Title:** Missing texture/asset files
- **Severity:** P0
- **Owner:** AI-5
- **Where:** `blockman/textures/`
- **Repro:**
  1. Run `node blockman/ai2-check-assets.js`.
  2. Observe missing files in the output.
- **Expected:** All referenced assets should exist.
- **Actual:** Several assets are missing.
- **Confidence:** High

---
SAFE
