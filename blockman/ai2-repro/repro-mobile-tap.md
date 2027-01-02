# Repro: Mobile Touch Target & Overflow Issues

## Title
Sub-44px tap targets and viewport overflow on mobile resolutions (360x640).

## Severity
P1

## Owner
AI-4 (UI)

## Where
`blockman/bedwars.html`, `blockman/index.html` UI controls & shop buttons

## Repro Steps
1. Open `blockman/bedwars.html` or `blockman/index.html` in mobile viewport simulator (360x640).
2. Attempt to tap small inventory/shop buttons.
3. Observe difficulty hitting targets under 44px and potential horizontal/vertical overflow.

## Expected vs Actual
- **Expected:** All interactive buttons are at least 44px with proper padding and responsive scaling.
- **Actual:** Several touch targets are cramped or overflow the viewport.

## Confidence
High
