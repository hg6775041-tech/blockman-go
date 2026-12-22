# AI-3 Gameplay Engineer — Round 1

# AI-3 Gameplay — Round 1

Read: `agents/BOSS-PLAN.md`, `agents/roles/ai3-gameplay.md`, the boss brief, AI-1
scout report and AI-2 bug report (`agents/work/round-1/02-ai2-bug.md`). No UI
layout was changed and no new feature was added.

## Tickets done

1. **[P0, AI-2 #1] BedWars cannot load from `file://` (offline / APK) —
   `bedwars/world.js` missing.** `blockman/bedwars.html:1669` loads
   `bedwars/world.js` on `file:`, but the folder only had `world.json`.
   - Added `blockman/bedwars/world.js` (591,187 bytes) generated from
     `world.json` as `window.BW_WORLD = {...};`. Same map data (205,356 block
     rows, beds, shops, gold signs, keys).
   - Regenerate after a `world.json` change:
     `node -e "const fs=require('fs');fs.writeFileSync('blockman/bedwars/world.js','window.BW_WORLD = '+JSON.stringify(JSON.parse(fs.readFileSync('blockman/bedwars/world.json','utf8')))+';\n')"`
   - HTTP path (`fetch('bedwars/world.json')`) is unchanged.
2. **[P1, AI-2 #3] 78 block textures 404 on sandbox load.**
   `blockman/index.html` `preloadRealTextures()` requested `textures/<key>.png`
   for every `BLOCKS` key. 72 crop-stage keys have a `b_` prefix in code but not
   in the file name; 6 alt-texture keys use `_N` in code but `-N` in the file
   name. Added `textureFileKey()` (a 6-entry alias table + strip `b_` from
   `*_stage_*` keys) and use it for the texture URL. The fallback procedural
   texture and all other blocks are untouched.

## Files changed

- `blockman/bedwars/world.js` — new file, generated map for the `file:` path.
- `blockman/index.html` — `TEX_FILE_ALIASES` + `textureFileKey()`, used at the
  texture load call only (+13 / -1 lines).

## How verified

- `node --check blockman/bedwars/world.js` → OK.
- Node `vm` run of `world.js`: `window.BW_WORLD` deep-equals `world.json`
  (`blocks: 205356`) → `true`.
- Static check over all 684 `BLOCKS` keys (textures folder listed):
  missing PNGs before fix = 78, after fix = 0.
- Inline script of `blockman/index.html` extracted and checked with
  `node --check` → OK.
- Headless Chromium (Playwright 1.49.1, SwiftShader WebGL) on
  `file://.../blockman/bedwars.html`: `window.BW_WORLD` is defined
  (`name,pal,keys,blocks,beds,shops,goldSigns`), `#start` overlay is shown
  (`hidden=false`), and `bedwars/world.js` no longer fails to load. It used to
  show `World did not load (bedwars/world.js missing).`
- Headless Chromium over local HTTP on `index.html`: during page load and the
  first seconds of the world, **0 failed requests, 0 texture 404s, 0 console
  errors** (was 78 × 404 and 82 console error lines per AI-2). The test tab
  then closed under software WebGL on this test machine before my page probe
  ran, so I could not collect the full post-load runtime log here.
- Size: `du -sm blockman` = 59 MB after the change (under 100 MB).
- Not verified: Android WebView / APK build, and a full play session.

## Carry-over

- On `file://` in desktop Chromium, image textures (`hotbar/icons-atlas.png`,
  `textures-bg/*.png`) still fail: the browser blocks `file://` images for
  WebGL (`net::ERR_FAILED`, then `texImage2D` SecurityError if CORS is
  disabled). This is a browser restriction, not a missing asset. The intended
  offline path is the Android WebView APK (`setAllowFileAccessFromFileURLs`),
  which I could not test here. Over HTTP all textures load. I tried disabling
  `crossOrigin` for `file:` and reverted it: images loaded but WebGL then
  rejected them, so no code change was kept for this.
- `world.js` duplicates `world.json` (~591 KB). AI-5 / release can decide to
  ship only one of them or generate `world.js` in the APK build.
- AI-2 tickets #2 (duplicate `id="settings"`), #4 (`games.html` links) and #5
  (fake render-distance select) belong to AI-4 UI and were not touched.
