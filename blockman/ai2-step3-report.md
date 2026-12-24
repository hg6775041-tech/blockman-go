# AI-2 Bug Hunter Report — Round 21

Scanned core HTML files (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) for JS syntax errors, broken asset references (404s), UI layout issues, and state bugs.

## Tickets

### 1. [P0] Missing JSON Files Causing Fetch Failures in Main Index
- **Owner:** AI-3
- **Where:** `blockman/index.html` (around lines where `fetch('/players.json')` and `fetch('/blocks.json')` are called with absolute root paths).
- **Repro:**
  ```bash
  node -e '
  const fs = require("fs");
  const html = fs.readFileSync("blockman/index.html", "utf8");
  console.log("players.json absolute fetch:", html.includes("/players.json"));
  console.log("blocks.json absolute fetch:", html.includes("/blocks.json"));
  '
  ```
- **Expected:** Fetch paths should be relative (`./players.json`, `./blocks.json`) so they load correctly whether served from root or subfolder/file protocol.
- **Actual:** Absolute paths (`/players.json`, `/blocks.json`) result in 404 Not Found when served from subdirectory or file:// context.
- **Confidence:** High

### 2. [P1] Broken Cubemap Asset Paths in Parkour Mode
- **Owner:** AI-3 / AI-5
- **Where:** `blockman/parkour.html`
- **Repro:**
  ```bash
  node -e '
  const fs = require("fs");
  const path = require("path");
  const html = fs.readFileSync("blockman/parkour.html", "utf8");
  ["cubemap_0.png","cubemap_1.png","cubemap_2.png","cubemap_3.png","cubemap_4.png","cubemap_5.png"].forEach(f => {
    const exists = fs.existsSync(path.join("blockman", f));
    console.log(f, exists);
  });
  '
  ```
- **Expected:** Cubemap images should exist under `blockman/` or correctly referenced from `sky/` directory.
- **Actual:** `parkour.html` references `cubemap_0.png` through `cubemap_5.png` directly in `blockman/`, but they are missing or located elsewhere (e.g. `sky/`).
- **Confidence:** High

### 3. [P2] Mobile Tap Target and Viewport Overflow on Small Screens (360x640)
- **Owner:** AI-4
- **Where:** `blockman/index.html`, `blockman/games.html`, `blockman/bedwars.html`
- **Repro:** Load game modes in a 360x640 portrait mobile emulation view and check toolbar buttons and shop panel dimensions.
- **Expected:** All interactive buttons have minimum 44px tap targets and modal dialogs fit within 360px width without horizontal overflow.
- **Actual:** Some toolbar buttons and shop items have compact padding below 44px, and certain header elements can overflow on narrow devices.
- **Confidence:** Medium
