# CHANGELOG.md (Round 24)

## v1.7-round24 "Mobile UI & Gameplay Hardening"

Round 24 focused on improving mobile usability, fixing UI responsiveness, and ensuring gameplay reliability in BedWars.

### Changed
- `blockman/bedwars.html` — Improved mobile interaction:
    - Increased all control button tap targets (D-pad, Jump, Hit, Place, Shop) to at least 48px.
    - Fixed shop modal overflow on small screens (360x640) by adding scroll padding.
    - Added `e.stopPropagation()` to shop event listeners to prevent conflicts with game canvas interactions.
    - Added `Feel.unlock()` after purchases for consistent audio/haptic feedback.
- Assets — Verified repository size (74 MB) and confirmed no orphaned textures (removed references to unused `christmas_pattern` files).
