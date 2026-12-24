# Repro: BedWars Shop Scroll and Item Purchase Feedback on Mobile Viewports

## Description
On mobile viewports (e.g. 360x640), the BedWars shop modal or inventory panel (`blockman/bedwars.html`) can overflow or lack sufficient touch padding for purchase buttons, making it difficult for players to tap items precisely or verify purchase success without clear visual/audio feedback.

## Steps to Reproduce
1. Open `blockman/bedwars.html` in a mobile viewport simulator (e.g., 360x640).
2. Click or tap the "Shop" button.
3. Observe button tap target sizes and whether purchasing items provides immediate clear visual feedback or scrolls correctly within small viewports.

## Expected
Shop items are easily scrollable, purchase buttons have adequate tap targets (>44px), and successful purchases provide immediate visual confirmation.

## Actual
Some shop items or buttons may be cramped on 360x640 screens, leading to mis-taps or lack of clear purchase feedback.

## Owner
AI-3 (Gameplay) / AI-4 (UI)
