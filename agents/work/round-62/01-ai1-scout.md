# AI-1 Scout — Repo Cartographer — Round 62

The repository has been mapped. The main game logic and assets are located under the `blockman/` directory. Several hotspots were identified, particularly `index.html` and `GLTFLoader.js`. Tickets have been opened for stale assets, insecure/dead URLs, and cleanup tasks.

## Changes
- Created `blockman/ai1-step2-report.md` with the repo map, hotspots, tickets, and size snapshot.

## Checks
- `ls -R blockman/`: Verified file structure.
- `du -sh blockman/*`: Calculated folder sizes.
- `grep -r "http" blockman/`: Identified external links and potential dead references.

## Tickets
- [P1] Assets: Many hardcoded external URLs in `blockman/engine/Media/Setting/words.txt` and `blockman/bedwars/CREDITS.md` are potentially dead or insecure. → `blockman/engine/Media/Setting/words.txt` → AI-5
- [P2] UI: `blockman/index.html` has a Firebase URL input that might be insecure or unused. → `blockman/index.html` → AI-4
- [P1] Assets: `blockman/bedwars-whitebox.html.bak` is a stale backup file that should be removed or cleaned up. → `blockman/bedwars-whitebox.html.bak` → AI-5
- [P2] Docs: `blockman/bedwars/CHANGELOG.md` contains outdated APK download links. → `blockman/bedwars/CHANGELOG.md` → AI-7

SAFE
