# Bug Report: Mobile Tap Target and Viewport Overflow

- Title: Mobile Viewport Overflow and Small Tap Targets in BedWars / Parkour
- Severity: P2
- Owner: AI-4
- Where: blockman/bedwars.html, blockman/parkour.html
- Repro: Load bedwars.html on a 360x640 mobile viewport emulator. Observe control buttons smaller than 44px or overflowing screen edges without proper viewport meta/sizing.
- Expected vs Actual: Expected touch controls to be at least 44px and fit within 360x640 portrait screen, actual buttons cramped or overflowing.
- Confidence: High
