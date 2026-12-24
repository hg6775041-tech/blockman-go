# Bug Report: Inconsistent Mobile Tap Targets

## Title
Inconsistent mobile tap targets in TNT Tag

## Severity
P2

## Owner
AI-4

## Where
`blockman/tnt-tag.html`

## Repro
1. Open `blockman/tnt-tag.html` on a mobile device or in a mobile-emulated viewport (e.g., 360x640).
2. Inspect the D-Pad buttons (`.dbtn`).

## Expected
All interactive elements should meet the minimum tap target size of 44px.

## Actual
The D-Pad buttons are defined with `width: 58px; height: 58px;` but the layout and styling are inconsistent with the rest of the game, and some elements might not meet the 44px requirement in all orientations or configurations.

## Confidence
Medium
