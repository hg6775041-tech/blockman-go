# AI-2 Bug Hunter Report — Round 37

I have scanned the repository, verified asset references, checked JavaScript syntax, DOM element bindings, and UI tap targets/viewports across all main game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

## Bugs Found & Repro Tickets

### 1. [P0] Missing JSON configuration files referenced in `index.html` (`players.json`, `blocks.json`)
- **Severity**: P0
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/index.html`
- **Repro**:
  ```bash
  node -e '
  const fs = require("fs");
  const html = fs.readFileSync("blockman/index.html", "utf8");
  console.log(html.includes("players.json"), html.includes("blocks.json"));
  '
  # Check if players.json or blocks.json exist in blockman/
  ls -la blockman/players.json blockman/blocks.json 2>&1 || echo "Missing files"
  ```
- **Expected**: `players.json` and `blocks.json` should exist in `blockman/` so sandbox state loads correctly without network 404s.
- **Actual**: References exist in `index.html` but the files are absent, leading to 404 network errors and potential fallback failure when initializing block types or multiplayer player lists.
- **Confidence**: High

### 2. [P1] Missing Cubemap Texture Assets in `parkour.html`
- **Severity**: P1
- **Owner**: AI-5 (Assets) / AI-3 (Gameplay)
- **Where**: `blockman/parkour.html`
- **Repro**:
  ```bash
  node -e '
  const fs = require("fs");
  const parkour = fs.readFileSync("blockman/parkour.html", "utf8");
  const matches = parkour.match(/cubemap_[0-5]\.png/g);
  console.log("Referenced cubemaps:", [...new Set(matches)]);
  ["0","1","2","3","4","5"].forEach(n => {
    const exists = require("fs").existsSync("blockman/cubemap_" + n + ".png");
    console.log("cubemap_" + n + ".png exists:", exists);
  });
  '
  ```
- **Expected**: Skybox cubemap images (`cubemap_0.png` through `cubemap_5.png`) should be present in `blockman/` to render skybox backgrounds.
- **Actual**: References in `parkour.html` expect them in the root of `blockman/`, but they are missing or stored elsewhere (e.g. in `sky/`), resulting in 404 asset errors.
- **Confidence**: High

### 3. [P2] Missing Viewport Meta Tag in `games.html`
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/games.html`
- **Repro**:
  ```bash
  node -e '
  const fs = require("fs");
  const games = fs.readFileSync("blockman/games.html", "utf8");
  console.log("games.html has viewport meta:", games.includes("name=\"viewport\""));
  '
  ```
- **Expected**: All entry HTML pages must include proper mobile viewport scaling to prevent pinch-zoom layout shifts on mobile devices.
- **Actual**: `games.html` lacks explicit viewport meta tag configuration, risking scaling issues on mobile viewports (360x640).
- **Confidence**: Medium

---
## Checks
- Ran custom AST and regex scanning scripts (`blockman/ai2-scan.js`) to verify syntax, DOM element ID bindings, canvas sizing, and asset paths across all entry points.
- Verified folder sizes and asset consistency.
