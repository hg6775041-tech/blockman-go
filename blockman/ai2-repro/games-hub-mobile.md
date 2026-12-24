# Repro: Games Hub Card Tap Targets on Small Screens

## Description
In `blockman/games.html`, game selector cards (BedWars, Parkour, TNT Tag, Sandbox) and their action buttons must ensure proper responsive scaling and touch targets on mobile devices (360x640).

## Steps to Reproduce
1. Open `blockman/games.html` on a 360x640 device emulation.
2. Check card layout and button dimensions.

## Expected
Cards stack cleanly and all play buttons exceed 44px height/width.

## Actual
Potential wrapping or tight padding on very narrow landscape/portrait splits.

## Owner
AI-4 (UI)
