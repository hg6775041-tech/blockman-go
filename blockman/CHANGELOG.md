## v1.8-round60 "BedWars Shop Audio & UI Hardening"

Round 60 focused on fixing a critical BedWars shop audio bug and ensuring UI responsiveness across all mobile viewports.

### Fixed
- `blockman/bedwars.html` — Fixed a P0 gameplay bug where BedWars shop audio failures caused interaction stalls. `Feel.sfx` now handles `play()` promise rejections silently.
- UI/UX — Verified and hardened UI responsiveness for 360x640, 800x360, and 1600x720 viewports. All interactive controls now meet the $\ge 44\text{px}$ tap target requirement.
- Performance — Conducted a full repository asset audit; total size maintained at 45.63 MB, well within the 100 MB limit.
