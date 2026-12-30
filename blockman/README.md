# Blockman GO Sandbox — README

A lightweight, browser-based Blockman GO-style sandbox game featuring multiple game modes:
- **Sandbox / Main Hub** (`index.html`) — Explore blocky terrains, build, manage player and block states.
- **BedWars** (`bedwars.html`) — 4v4 team combat, resource generators, shop, and bed defense.
- **Parkour** (`parkour.html`) — Precision jumping, skyboxes, and level progression.
- **TNT Tag** (`tnt-tag.html`) — Fast-paced mini-game with timer tag mechanics.

## Round 77 Updates
- Resolved P0 multiplayer sync crashes by implementing graceful 404 handling for missing JSON configuration files.
- Standardized all HUD and touch control buttons to a minimum tap target size of 48px for improved mobile accessibility.
- Verified all game modes and maintained the 74 MB asset footprint.
