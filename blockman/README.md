# Blockman GO Sandbox — README

A lightweight, browser-based Blockman GO-style sandbox game featuring multiple game modes:
- **Sandbox / Main Hub** (`index.html`) — Explore blocky terrains, build, manage player and block states.
- **BedWars** (`bedwars.html`) — 4v4 team combat, resource generators, shop, and bed defense.
- **Parkour** (`parkour.html`) — Precision jumping, skyboxes, and level progression.
- **TNT Tag** (`tnt-tag.html`) — Fast-paced mini-game with timer tag mechanics.

## Round 67 Updates
- Fixed BedWars AudioContext & touch activation race condition for audio-enabled shop purchases and mobile interactions.
- Hardened mobile UI tap targets (>= 44px) and verified responsive layouts across 360x640, 800x360, and 1600x720 viewports.
- Audited asset footprint (74.0 MB total) and maintained strict compliance with the 100 MB budget.
