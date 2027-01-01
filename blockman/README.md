# Blockman GO Sandbox — README

A lightweight, browser-based Blockman GO-style sandbox game featuring multiple game modes:
- **Sandbox / Main Hub** (`index.html`) — Explore blocky terrains, build, manage player and block states.
- **BedWars** (`bedwars.html`) — 4v4 team combat, resource generators, shop, and bed defense.
- **Parkour** (`parkour.html`) — Precision jumping, skyboxes, and level progression.
- **TNT Tag** (`tnt-tag.html`) — Fast-paced mini-game with timer tag mechanics.

## Round 90 Updates
- Completed full round 90 bug hunting, defensive BedWars shop & audio error resilience, mobile UI viewport/tap target verification ($\ge 44\text{px}$), and asset performance audits.
- Maintained asset footprint at ~45.63 MB total (runtime assets ~15.63 MB), well within the 100 MB budget rule.
- Confirmed SAFE verification status across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) and key mobile viewports (360x640, 800x360, 1600x720).
