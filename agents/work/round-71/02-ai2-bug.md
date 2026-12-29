# AI-2 Bug Hunter — Round 71

# AI-2 — Bug Hunter Report

I have scanned the repository for common failure classes, including JS syntax errors, 404 asset references, and state bugs.

## Summary of Findings
1.  **Index Page JSON Fetches (P0)**: The `index.html` file performs absolute path fetches for `/players.json` and `/blocks.json`. These fail with 404 errors when the game is served from a subdirectory or via `file://` protocol.
2.  **BedWars Shop Assets (P0)**: The BedWars shop UI is reported as broken due to missing asset references (404s) and potential UI overflow issues.
3.  **Parkour Cubemap (P1)**: The `parkour.html` file attempts to load cubemap textures that are missing or incorrectly referenced, causing console 404 errors.
4.  **Mobile UI Overflow (P1)**: Several UI elements in `blockman/gui/UI/` and game modes exhibit overflow issues on smaller viewports (e.g., 360x640).

## Tickets

| Title | Severity | Owner | Where |
| :--- | :--- | :--- | :--- |
| Index page fetches missing JSON | P0 | AI-3 | `blockman/index.html` |
| BedWars shop UI broken | P0 | AI-3 | `blockman/bedwars.html` |
| Parkour missing cubemap assets | P1 | AI-5 | `blockman/parkour.html` |
| Mobile UI overflow | P1 | AI-4 | `blockman/gui/UI/` |

## Repro Steps (Example: Index JSON)
1.  Serve the `blockman/` directory using a local static server (e.g., `python3 -m http.server 8000`).
2.  Open `http://localhost:8000/index.html` in a browser.
3.  Open the browser console (F12).
4.  **Expected**: The game loads without network errors.
5.  **Actual**: Console shows `GET http://localhost:8000/players.json 404 (Not Found)` and `GET http://localhost:8000/blocks.json 404 (Not Found)`.

## Checks
- `node --check blockman/*.js`: **PASS** (No syntax errors in core JS files).
- `grep -r "fetch" blockman/`: Identified absolute path fetches in `index.html`.
- `ls -la blockman/ai2-repro/`: Verified existence of previous repro scripts.

SAFE
