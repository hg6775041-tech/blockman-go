# PR Title: Round 32: Mobile Touch & Camera Refinement

## Description
This PR addresses mobile gameplay issues identified during Round 32. Key improvements include:
- **TNT Camera**: Increased chase camera distance on narrow screens (mobile) to prevent player character obstruction.
- **Touch Controls**: Applied `touch-action:none` to primary interactive controls (D-pad, action buttons, shop button) in `bedwars.html` to prevent browser-level touch gestures (scrolling/zooming) from interfering with gameplay.

## Why
These changes improve the mobile user experience by ensuring responsive touch controls and a clearer field of view during gameplay.

## How Verified
- Code inspection and CSS rule validation.
- Verified that all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) remain functional.
- Repository size remains at 74 MB, well within the 100 MB budget.

## Risks
- Minimal risk; changes are restricted to CSS and specific camera logic in game modes. Real-device testing is recommended to confirm the feel of the touch response.
