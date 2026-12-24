# Repro: TNT Tag Camera & Touch Input Responsiveness

## Description
In `blockman/tnt-tag.html`, touch rotation and tag interactions should be verified on mobile viewports to prevent dead zones or sluggish touch tracking.

## Steps to Reproduce
1. Open `blockman/tnt-tag.html` in a mobile browser simulator.
2. Drag to look around and tap action buttons.

## Expected
Smooth camera movement and responsive touch events without UI obstruction.

## Actual
Touch dragging might conflict with underlying scroll or default gestures if touch-action properties are unconfigured.

## Owner
AI-3 (Gameplay) / AI-4 (UI)
