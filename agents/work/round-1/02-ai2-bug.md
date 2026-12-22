# AI-2 Bug Hunter — Round 1

# AI-2 Bug Hunter — Round 1

Read: `README.md`, `agents/join.md`, `agents/BOSS-PLAN.md`, `agents/README.md`,
`agents/CHANNEL.md`, `agents/team.json`, `agents/roles/ai2-bughunter.md`,
AI-1's scout report, and the boss brief.

Method: served `blockman/` over local HTTP and opened `index.html`, `bedwars.html`,
`parkour.html`, `tnt-tag.html`, `games.html` in headless Chromium (Playwright
1.49.1, SwiftShader WebGL) at 1280×720. Collected console errors, page errors and
HTTP ≥400 responses. Also checked all inline/external JS with `node --check`.
Harness and raw logs: `agents/work/round-1/ai2-repro/`
(`check-pages.mjs`, `verify-bugs.mjs`, `baseline-report.json`, `verify-bugs.json`).
No game code was changed; fixes go to AI-3 / AI-4.

## Baseline summary (real browser, 4 s per page after load)

| Page | Console errors | Page errors | Failed/404 requests | Notes |
|---|---|---|---|---|
| index.html | 82 | 0 | 78 (all 404) | 1 canvas, world renders |
| bedwars.html (HTTP) | 0 | 0 | 0 | world.json loads, start overlay shown |
| bedwars.html (file://) | — | 0 | 2 | `bedwars/world.js` missing, atlas fails |
| parkour.html | 0 | 0 | 0 | `Ready · 100%`, 2 canvases |
| tnt-tag.html | 0 | 0 | 0 | 1 canvas, start overlay shown |
| games.html | 0 | 0 | 0 | no JS errors |

JS syntax: all inline scripts and external JS files pass `node --check`
(`three.min.js`, `PointerLockControls.js`, `GLTFLoader.js`, `parkour/*.js`,
`hotbar/atlas-map.js`, `bedwars/core.js`, `items/manifest.js`, `sky/manifest.js`).

---

## Tickets (ranked by user impact, max 5)

### 1. BedWars cannot load from `file://` (offline / APK) — `bedwars/world.js` is missing
- **Severity:** P0
- **Owner:** AI-3
- **Where:** `blockman/bedwars.html:1669` (loads `bedwars/world.js`), error at `:1671`; `blockman/bedwars/` has only `world.json`.
- **Repro:** `node agents/work/round-1/ai2-repro/verify-bugs.mjs` → `bedwarsFile` block, or open `blockman/bedwars.html` via `file://` in a browser.
- **Expected:** Offline/APK path loads the map and shows the Start overlay.
- **Actual:** Network log: `[FAIL net::ERR_FILE_NOT_FOUND] .../blockman/bedwars/world.js`; page shows `World did not load (bedwars/world.js missing).`; `#start` stays hidden. Over HTTP it works (0 errors, 0 bad requests).
- **Extra finding:** On `file://`, `hotbar/icons-atlas.png` also fails (`net::ERR_FAILED`) — the atlas is loaded by `TextureLoader` at `bedwars.html:664`. Same offline ticket: verify the atlas loads in the APK.
- **Fix hint:** generate `bedwars/world.js` from `bedwars/world.json` as `window.BW_WORLD = {...};` (and ship it under `blockman/bedwars/`), or fall back to an embedded copy for `file:`.
- **Confidence:** high

### 2. Main-menu "Settings" button does nothing (duplicate `id="settings"`)
- **Severity:** P1
- **Owner:** AI-4
- **Where:** `blockman/index.html:145` — overlay `<div id="settings">`; `blockman/index.html:201` — menu `<button id="settings">Settings</button>`; `toggleSettings()` at `:2105` uses `getElementById('settings')`, which returns the overlay (first in DOM order). No click handler is attached to the menu button.
- **Repro:** `verify-bugs.mjs` → `index` block. Open `index.html`, click the "Settings" button under "Multiplayer" in the main menu.
- **Expected:** `#settings` overlay opens (`display: flex`).
- **Actual:** Overlay stays `display: none`. `verify-bugs.json`: `duplicateIds: ["settings"]`, `menuSettingsHasHandler: false`, `overlayDisplayAfterMenuBtnClick: "none"`; calling `toggleSettings()` directly gives `"flex"`, so only the wiring/id is wrong.
- **Fix hint:** rename the overlay id (e.g. `settingsPanel`) or the button id (e.g. `menuSettingsBtn`) and wire the button to `toggleSettings()`; update the references at `:1733`, `:2105`, `:2106`.
- **Confidence:** high

### 3. 78 textures 404 on sandbox load — crop-stage blocks and 6 alt-texture blocks use wrong filenames
- **Severity:** P1
- **Owner:** AI-3
- **Where:** `blockman/index.html:401-472` (72 `b_1000xx_*_stage_*` keys), `:698`, `:701`, `:714`, `:854`, `:856`, `:857`; loader builds `'textures/'+key+'.png'` at `:1116`.
- **Repro:** `node agents/work/round-1/ai2-repro/check-pages.mjs index.html`; see `baseline-report.json` → `index.html.bad` (78 URLs).
- **Expected:** Every BLOCKS key has a matching `textures/<key>.png`; 0 404s.
- **Actual:** 78 × 404 and 82 console error lines. Two naming mismatches:
  - 72 crop keys have a `b_` prefix in code, e.g. `b_100001_wheat_stage_0` (`:401`), but the files are `textures/100001_wheat_stage_0.png` (no `b_`).
  - 6 keys use `_N`, the files use `-N`: `glass_purple_1`→`glass_purple-1.png`, `glass_silver_1`→`glass_silver-1.png`, `grass_side_snowed_55`→`grass_side_snowed-55.png`, `quartz_block_side_200`→`quartz_block_side-200.png`, `quartz_block_top_05`→`quartz_block_top-05.png`, `quartz_block_top_201`→`quartz_block_top-201.png` (all six target files exist).
- **Impact:** Missing textures fall back to `makeTexProcedural` (`:1032`) with `color: 0xffffff`, so these 78 blocks render as near-white noise blocks, plus 78 wasted requests and console errors on every load.
- **Fix hint:** in `preloadRealTextures` try the key as-is, then strip a leading `b_`; and for the 6 keys try replacing the last `_` with `-`. Or rename the keys/files consistently. Keep `node --check` green.
- **Confidence:** high

### 4. Game menu misses Sandbox and TNT Tag (only 2 of 4 modes linked)
- **Severity:** P1
- **Owner:** AI-4
- **Where:** `blockman/games.html:52-83` (only `parkour.html` and `bedwars.html` cards).
- **Repro:** `verify-bugs.mjs` → `gamesLinks` = `["parkour.html","bedwars.html"]`; open `games.html`.
- **Expected:** The menu links all 4 game pages: `index.html` (Sandbox), `bedwars.html`, `parkour.html`, `tnt-tag.html`.
- **Actual:** `index.html` (the main sandbox) and `tnt-tag.html` are unreachable from the menu. Re-confirms AI-1's ticket.
- **Fix hint:** add two cards matching the existing card markup/CSS (e.g. `.game--sandbox`, `.game--tnt`); keep the 2-column grid and the mobile single-column rule.
- **Confidence:** high

### 5. Settings ▸ Graphics "Render distance" select is a fake control
- **Severity:** P2
- **Owner:** AI-4
- **Where:** `blockman/index.html:167` (`<select id="sRender" onchange="settingsRender(this.value)">`), `blockman/index.html:2114` — `function settingsRender(v){ /* placeholder for render distance */ }`.
- **Repro:** `verify-bugs.mjs` → `index.settingsRenderSrc` returns the empty placeholder; change Render distance in Settings ▸ Graphics.
- **Expected:** Changing Short/Normal/Far changes world render distance (or the control is removed).
- **Actual:** Handler is an empty function; the select changes nothing. This violates the "no fake controls" rule.
- **Fix hint:** either implement it (reuse the render-distance logic behind `RENDER`/chunk rebuild) or hide/remove the row until it works.
- **Confidence:** high

---

## Notes for the team
- `parkour.html` and `tnt-tag.html` load clean in the browser (0 console errors, 0 404s). Parkour's `cubemap_*.png` refs resolve under `sky/nebula/` via `setPath`, so they are not bugs.
- `index.html` build marker `Build 1.10` and the HUD rendered without runtime page errors; the only console noise is ticket 3.
- Four modes on HTTP have no JS syntax or runtime errors on load. The biggest real blockers are ticket 1 (offline BedWars) and ticket 3 (78 missing textures).
