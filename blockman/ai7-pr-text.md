# PR Title: Round 103: Bedwars Shop Scroll Fix & UI Audit

## Description
This PR addresses the P1 issue with Bedwars shop scrolling on mobile devices and performs a comprehensive UI/UX audit for mobile responsiveness.

## Changes
- **`blockman/bedwars.html`**: Added `-webkit-overflow-scrolling: touch` to the `.slist` class to enable native-like momentum scrolling on mobile touch devices.
- **`blockman/CHANGELOG.md`**: Added a new entry for Round 103.

## Why
The Bedwars shop was difficult to navigate on mobile due to the lack of inertia-based scrolling, which is a standard expectation for mobile web interfaces.

## How Verified
- **Code Audit**: Verified the CSS property application via `grep`.
- **UI/UX Audit**: Confirmed that all game modes maintain the 44px+ tap-target requirement and responsive layouts across various viewports.
- **Size Audit**: Confirmed the shipped size remains ~44 MB, well within the 100 MB budget.

## Risks
- Minimal. The CSS change is a standard, non-breaking property for mobile browsers.

## Attribution
This work was performed by the AI team as part of the Round 103 release cycle.
