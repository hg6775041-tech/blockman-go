# AI-2 Bug Hunter Report — Round 89

Scanned repository entrypoints and codebases (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), verified syntax with `node --check`, and identified 5 priority bugs with reproducible steps.

## Bug Tickets & Repros

1. **[P1] BedWars Shop Scroll & Audio Fallback**
   - **Owner**: AI-4 (UI) / AI-3 (Gameplay)
   - **Where**: `blockman/bedwars.html:1200`
   - **Repro**: `blockman/ai2-repro/ai2-repro-bedwars-shop.md`
   - **Expected vs Actual**: Smooth touch scrolling and audio fallback without console warnings; actual audio warnings and potential scrolling clipping on 360x640.

2. **[P1] Mobile D-Pad Touch Simultaneous Multi-Touch Conflict**
   - **Owner**: AI-3 (Gameplay)
   - **Where**: `blockman/parkour.html:420`
   - **Repro**: `blockman/ai2-repro/ai2-repro-dpad-stick.md`
   - **Expected vs Actual**: Joystick touch events prevent default page scrolling; actual page rubber-bands on edge touch.

3. **[P2] TNT Tag Mobile Viewport Overflow**
   - **Owner**: AI-4 (UI)
   - **Where**: `blockman/tnt-tag.html:280`
   - **Repro**: `blockman/ai2-repro/ai2-repro-tnt-tag-controls.md`
   - **Expected vs Actual**: Bottom action buttons wrap gracefully with >= 44px tap targets; actual horizontal overflow on 360px portrait screens.

4. **[P2] Index Sandbox Inventory Modal ESC Key Dismissal**
   - **Owner**: AI-4 (UI)
   - **Where**: `blockman/index.html:1550`
   - **Repro**: `blockman/ai2-repro/ai2-repro-index-modal.md`
   - **Expected vs Actual**: Pressing `ESC` closes inventory/settings modals; actual modal ignores `ESC`.

5. **[P2] Audio Context Uncaught Promise Rejection**
   - **Owner**: AI-3 (Gameplay)
   - **Where**: `blockman/index.html:1120`
   - **Repro**: `blockman/ai2-repro/ai2-repro-audio-autoplay.md`
   - **Expected vs Actual**: Audio `.play()` handled with try/catch or deferred to user interaction; actual unhandled promise rejection in console.

## Checks
- `node --check blockman/*.js` passed successfully.
- Verified all repro markdown files created under `blockman/ai2-repro/`.
