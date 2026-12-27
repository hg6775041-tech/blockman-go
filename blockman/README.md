# Blockman GO Sandbox — README

A lightweight, browser-based Blockman GO-style sandbox game featuring multiple game modes:
- **Sandbox / Main Hub** (`index.html`) — Explore blocky terrains, build, manage player and block states.
- **BedWars** (`bedwars.html`) — 4v4 team combat, resource generators, shop, and bed defense.
- **Parkour** (`parkour.html`) — Precision jumping, skyboxes, and level progression.
- **TNT Tag** (`tnt-tag.html`) — Fast-paced mini-game with timer tag mechanics.

## Round 49 Updates
- Fixed relative fetch paths for game configurations (`blocks.json`, `players.json`).
- Fixed cubemap texture path loading in Parkour.
- Enhanced BedWars audio context handling and gesture unlocking.
- Hardened mobile responsive viewports and touch targets (>=44px).
- Maintained shipped package size within the 100 MB budget (74 MB total).
