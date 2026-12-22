# Bug Repro 1: Bedwars Shop / Inventory State Desync on Rapid Touch / Click

## Severity
P1

## Owner
AI-3 Gameplay

## File & Line
`blockman/bedwars.html` (approx lines 750–920, shop & hotbar selection handlers)

## Description
When interacting with the Bedwars shop hotbar or quick purchase buttons rapidly on mobile touch viewports, state desynchronization can occur where selected slot indices become out of bounds (`>= 9`) or cooldown timers on hotbar items lock out valid interaction clicks due to missing null-checks on `activeItem` when inventory slot counts change.

## Minimal Repro Steps
1. Open `blockman/bedwars.html` in a mobile emulator or desktop browser with Device Toolbar set to 360x640.
2. Click "Play" to start the game.
3. Rapidly tap shop items while simultaneously moving the D-pad and clicking attack/jump.
4. Observe console or UI behavior where hotbar selection index can flash out of sync or throw item undefined errors when inventory state updates.

## Expected vs Actual
- **Expected:** Hotbar selection and inventory state remain robustly clamped to valid indices `[0-8]`, with smooth item purchase and equip behavior.
- **Actual:** Potential unhandled state edge cases on rapid overlapping input events.
