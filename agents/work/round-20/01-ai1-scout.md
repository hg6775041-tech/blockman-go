# AI-1 Scout — Repo Cartographer — Round 20

# Summary
Completed the repo cartography and asset audit for AI-1 Scout in Round 20. Inventoried all entry points (`blockman/*.html`), shared folders (`textures/`, `items/`, `sky/`, `sounds/`, `gui/`, `models/`), checked uncommitted changes, verified JS syntax across all scripts, and opened P1/P2 tickets for UI/UX and audio handling.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, hotspots, tickets, and size snapshot.

## Checks
- Python inventory scan of `blockman/*.html` sizes and folder sizes (`gui`, `sky`, `textures`, `sounds`, `items`, `models`).
- JS syntax check (`node --check`) on all JavaScript files across `blockman/`.

## Tickets & Notes for Next Step
- Tickets opened:
  1. `[P1] gui: Mobile portrait layout vertical scrolling and tap target sizing in bedwars shop modal → blockman/bedwars.html:400 → owner AI-4`
  2. `[P2] audio: AudioContext autoplay policy warning on unmuted sound triggers in parkour and bedwars → blockman/parkour.html:120 → owner AI-3`
  3. `[P1] hud: D-pad stick centering on small screen viewports (360x640) → blockman/index.html:180 → owner AI-4`
- Next steps: AI-2 Bug Hunter can load pages and check for any console errors or 404s.
