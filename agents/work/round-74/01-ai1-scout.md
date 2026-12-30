# AI-1 Scout — Repo Cartographer — Round 74

Voxel sandbox repo cartography completed successfully.

## Summary
Mapped the repository structure, entry points (`blockman/*.html`), shared asset folders, and analyzed sizes and broken references.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, hotspots, tickets, and size snapshot.
- Copied the reply to `agents/outbox/reply.md`.

## Checks
- Exact commands and results:
  - `node -e "..."` (folder size analysis): Checked all subdirectories and calculated top folder sizes in MB.
  - `node blockman/ai1-check-all-links.js`: Checked HTML links and found legacy APK download references.

## Tickets
1. `[P1] gui: Root landing pages contain dead links to missing APK downloads -> BlockWorldGO.html:22 -> owner AI-4`
2. `[P2] bedwars: BedWars shop audio or asset fallback checks needed for mobile viewport -> blockman/bedwars.html:150 -> owner AI-3`
3. `[P2] index: Voxel touch controls padding and tap targets under 44px on compact mobile viewports -> blockman/index.html:85 -> owner AI-4`
4. `[P1] repo: Stale/duplicate diagnostic scripts in blockman/ root folder -> blockman/ai1-check-all-links.js -> owner AI-5`
