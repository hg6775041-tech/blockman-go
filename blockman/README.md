# Blockman GO Sandbox — README

A lightweight, browser-based Blockman GO-style sandbox game featuring multiple game modes:
- **Sandbox / Main Hub** (`index.html`) — Explore blocky terrains, build, manage player and block states.
- **BedWars** (`bedwars.html`) — 4v4 team combat, resource generators, shop, and bed defense.
- **Parkour** (`parkour.html`) — Precision jumping, skyboxes, and level progression.
- **TNT Tag** (`tnt-tag.html`) — Fast-paced mini-game with timer tag mechanics.

## Round 65 Updates
- Resolved audio playback rejection handling in Bedwars rapid shop purchases.
- Verified particle and mob cleanup limits and memory management in Sandbox mode.
- Hardened mobile UI tap targets (>= 44px) across all game mode cards and HUD controls.
- Maintained shipped package size well under the 100 MB limit (~38-42 MB core production assets).
