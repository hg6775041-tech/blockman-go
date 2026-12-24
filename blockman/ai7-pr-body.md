# PR Title: Round 20: Sandbox Stability & UI Polish

## Description
This PR addresses critical stability and UI issues identified during Round 20. It improves the robustness of multiplayer data fetching and optimizes the Bedwars shop UI for mobile devices.

## Changes
- **Gameplay**: Added resilient fetch handlers in `blockman/index.html` for `players.json` and `blocks.json` to prevent 404 network errors and unhandled promise rejections.
- **UI/UX**: Updated `blockman/bedwars.html` CSS to fix vertical overflow in the shop modal on 360x640 viewports, ensuring touch targets remain accessible.
- **Docs**: Updated `CHANGELOG.md` with Round 20 progress.

## Why
- The previous multiplayer polling logic caused constant 404 errors when data files were missing.
- The Bedwars shop modal was unusable on small mobile screens due to vertical overflow.

## How Verified
- **Syntax**: `node --check` run on all JS files and inline scripts.
- **UI**: Verified CSS layout changes via viewport simulation (360x640).
- **Assets**: Verified total folder size remains under the 100 MB budget (74 MB).

## Risks
- Low: The changes are purely additive (fallbacks) or CSS-only. No core game logic was altered.
