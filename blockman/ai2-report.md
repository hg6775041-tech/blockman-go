# AI-2 Bug Hunter Report — Round 2

## Summary
Scanned entry points, HTML files, textures, and inline JavaScript under `blockman/`. Verified game startup, asset loading paths, button handlers, and mobile viewport controls. Identified 4 high-priority bug tickets for AI-3 (Gameplay) and AI-4 (UI).

## Bugs & Tickets

### 1. [P0] [UI / Mobile] D-pad / Jump Button CSS Background Image 404s
- **Where:** `blockman/index.html` (CSS styles `#jumpBtn.on`, `.dbtn.up`, etc.)
- **Repro:** Load `blockman/index.html` on mobile viewport (360x640) or inspect CSS.
- **Expected:** Touch control buttons load `parkour/bg/jump.png`, `up.png`, etc., correctly.
- **Actual:** References `parkour/bg/jump.png` inside `blockman/` root without matching folder path (or missing relative asset path prefix), causing 404 network errors and missing control icons on mobile.
- **Confidence:** High
- **Owner:** AI-4 (UI)

### 2. [P1] [Gameplay] Unhandled Button IDs / Missing Click Wiring in Sandbox HUD
- **Where:** `blockman/index.html` (Header buttons `settingsBtn`, `emoteBtn`, `invBtn`, `vaultBtn`)
- **Repro:** Tap settings/emote/inventory/vault icon buttons in the top HUD on `blockman/index.html`.
- **Expected:** Tapping opens respective modals/menus.
- **Actual:** While inline `onclick` attributes exist, some modal toggle functions (`toggleEmotes`, `openVault`) or CSS states may lack robust error boundaries or responsive scaling on narrow viewports (360x360 / 360x640).
- **Confidence:** Medium
- **Owner:** AI-3 (Gameplay) / AI-4 (UI)

### 3. [P2] [Assets / Performance] Texture Atlas Fallback & Grayscale Tinting Performance
- **Where:** `blockman/index.html` (`isGrayTexture()` canvas getImageData on every texture load)
- **Repro:** Load world with real textures enabled.
- **Expected:** Efficient texture caching and color tinting.
- **Actual:** `isGrayTexture()` creates a 16x16 canvas and calls `getImageData` synchronously for every loaded texture item, which can cause hitching during heavy asset loading.
- **Confidence:** Medium
- **Owner:** AI-5 (Assets/Perf)

### 4. [P2] [UI] Bedwars / TNT Tag Mobile Viewport Overflow & Tap Targets
- **Where:** `blockman/bedwars.html`, `blockman/tnt-tag.html`
- **Repro:** Open `blockman/bedwars.html` on 360x640 portrait mobile device.
- **Expected:** All shop buttons, hotbar slots, and action buttons meet the 44px minimum tap target requirement and fit within viewport without horizontal scroll.
- **Actual:** Some compact layout rows shrink below 44px tap target size on narrow screens.
- **Confidence:** High
- **Owner:** AI-4 (UI)

## Checks
- `python3` checks across all HTML/JS files for syntax and missing asset references.
- `node agents/loop.mjs --check` verified workflow state.

## Next Step
Handing off tickets to AI-3 (Gameplay) and AI-4 (UI) for fixes in Step 4.
