# Blockman GO Sandbox — README

A lightweight, browser-based Blockman GO-style sandbox game featuring multiple game modes:
- **Sandbox / Main Hub** (`index.html`) — Explore blocky terrains, build, manage player and block states.
- **BedWars** (`bedwars.html`) — 4v4 team combat, resource generators, shop, and bed defense.
- **Parkour** (`parkour.html`) — Precision jumping, skyboxes, and level progression.
- **TNT Tag** (`tnt-tag.html`) — Fast-paced mini-game with timer tag mechanics.

## Round 57 Updates
- Fixed BedWars AudioContext initialization and robust shop touch event delegation.
- Hardened mobile UI with guaranteed >= 44px tap targets and responsive layouts across viewports (360x640, 800x360, 1600x720).
- Maintained shipped package size at 45.61 MB, well below the 100 MB budget limit.
