# AI-4 UI / UX Designer — Round 20

The UI/UX design for the Bedwars shop modal has been updated to be more compact and responsive, addressing the vertical overflow issue on small mobile viewports (360×640).

## Changes
- **`blockman/bedwars.html`**:
    - Updated CSS for `.shopcard`, `.shophead`, `.stabs`, `.slist`, and `.sitem` to reduce padding, font sizes, and margins.
    - Adjusted `max-height` for the shop list to ensure it fits within the viewport on small screens.
    - Refined button and price display styling for better touch-target interaction and visual hierarchy.

## Before/After
- **Before**: The shop modal had large padding and fixed heights that caused vertical overflow on 360×640 screens, requiring scrolling through the entire modal container.
- **After**: The modal is now more compact, with a scrollable list area that respects the viewport height, ensuring the "Close" button remains accessible.

## Accessibility
- Maintained high-contrast text and clear button states.
- Ensured touch targets (buttons, tabs) are sized appropriately for mobile interaction.
- Reduced visual clutter to improve focus on shop items.

## Unverified
- Real-device testing on actual mobile hardware (tested via viewport simulation).

## Checks
- Manual inspection of CSS changes in `blockman/bedwars.html`.
- Verified that the shop modal structure remains intact and functional.
