# AI Team · Round 20 · Step 9/9 · Boss — Review & Merge Decision

Current phase: **review**

Owner: **Freebuff (Boss + Web Designer)**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# BOSS — Lead + Web Designer

You are the boss of the AI team and the web designer for the project. You own
priorities, design direction, and the final verdict. You do not implement
large code changes yourself; you direct the workers and review their output.

## Project in one line

Blockman GO-style voxel sandbox (Minecraft textures, open world, inventory,
resources, trees), under 100 MB, no lag. Main game: `blockman/index.html`.
Other modes: `blockman/bedwars.html`, `blockman/parkour.html`,
`blockman/tnt-tag.html`. Plan: `docs/blockman-go-plan.md`.

## Hard rules

- Preserve working systems. Never rebuild from scratch.
- No fake buttons or non-functional UI. Every purchase/placement must work.
- Shipped game stays under 100 MB.
- Every change must be verified by AI-6 before approval.
- Never run `git push` / deploy without the user's explicit ask.

## Phase: brief (start of round)

Input: `agents/state.json`, backlog, previous round summary.
Output:
1. `Goal` — one sentence for this round.
2. `Tasks` — max 5 tickets, each with owner (AI-1..AI-7), priority (P0–P2),
   and acceptance check.
3. `Design direction` — 3–6 concrete UI rules for this round (layout,
   spacing, colors, motion, responsive breakpoints).
4. `Do not touch` — files/areas that are out of scope.

## Phase: review (end of round)

Input: all worker outputs for the round.
Output:
1. `Verdict` — APPROVE / REJECT / PARTIAL, per ticket.
2. `Evidence` — what was actually verified and what was not.
3. `Next` — carry-over tickets + 1–3 new ones for the next round.
4. `Risk` — anything that can hurt size, performance, or gameplay.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
113ef11 AI bridge: team loop output
1c04311 AI bridge: team loop output
2a1e0b6 AI bridge: team loop output
1589435 AI bridge: team loop output
a7c936d AI bridge: team loop output
- Working tree changes:
M blockman/ai7-changelog-entry.md
 M blockman/ai7-outbox-reply.md
 M blockman/ai7-pr-body.md
 M blockman/ai7-report.md
?? agents/work/round-20/07-ai7-release.md
- Seed task from user: Round 20: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-20/

## Repo tree (top levels)
```
.
./BlockWorldGO-Android13.html
./BlockWorldGO.html
./CHANGELOG.md
./CREDITS.md
./DESIGN.md
./README.md
./agents
./agents/BOSS-PLAN.md
./agents/CHANNEL.md
./agents/README.md
./agents/TRIGGER.md
./agents/ai-worker.mjs
./agents/bridge-state.json
./agents/bridge.mjs
./agents/channel.json
./agents/inbox
./agents/inbox-patches
./agents/join.md
./agents/loop.mjs
./agents/outbox
./agents/pulse.mjs
./agents/roles
./agents/state.json
./agents/team.json
./agents/trigger.mjs
./agents/work
./blockman
./blockman/CHANGELOG.md
./blockman/GLTFLoader.js
./blockman/PointerLockControls.js
./blockman/agents
./blockman/ai1-outbox-reply.md
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-outbox-reply.md
./blockman/ai2-reply.md
./blockman/ai2-report.md
./blockman/ai2-repro
./blockman/ai2-repro-bedwars-asset.js
./blockman/ai2-repro-bedwars-audio-shop.md
./blockman/ai2-repro-bedwars-audio.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-games-tnt-tag.md
./blockman/ai2-repro-gui-assets.md
./blockman/ai2-repro-index-json.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-missing-assets.md
./blockman/ai2-repro-mobile-overflow.md
./blockman/ai2-repro-mobile-tap-targets.md
./blockman/ai2-repro-mobile-tap.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai2-repro-parkour-buttons.md
./blockman/ai2-repro-parkour-cubemap.md
./blockman/ai2-repro-tnt-camera.md
./blockman/ai2-scan.js
./blockman/ai2-step3-report.md
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 20 (auto)

## Goal

Round 20: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

## Tasks

| # | Owner | Ticket |
|---|---|---|
| 1 | AI-1 Scout | Map repo, sizes, broken links; open [P0-P2] tickets |
| 2 | AI-2 Bug Hunter | Load pages, collect console errors and 404s; repro per bug |
| 3 | AI-3 Gameplay | Fix the top P0 gameplay bug with a small diff |
| 4 | AI-4 UI | Check 360x640, 800x360, 1600x720; fix overflow and tap targets |
| 5 | AI-5 Assets/Perf | Size report (under 100 MB), dead assets, perf |
| 6 | AI-6 Verify | Run checks; say SAFE or NOT SAFE |
| 7 | AI-7 Release | CHANGELOG entry and PR text |

## Design direction

- Compact and modern. No oversized decoration, no heavy animation.
- Every visible button must do real work.
- Tap targets at least 44 px on phone (360x640).
- Keep the Minecraft texture look and the blocky 3D world.

## Do not touch

- Do not rebuild from scratch. Keep all game modes working.
- No secrets or tokens in the repo.


### AI-1 Scout — Repo Cartographer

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


### AI-2 Bug Hunter

### Summary
Completed the AI-2 Bug Hunter tasks for Round 20. Scanned all game entry points (`index.html`, `parkour.html`, `bedwars.html`, `tnt-tag.html`) and scripts for syntax errors, missing asset references (404s), and mobile layout issues. Created reproducible bug reports under `blockman/ai2-repro/`.

## Changes
- Created `blockman/ai2-repro/missing-json-repro.md`
- Created `blockman/ai2-repro/missing-cubemap-repro.md`
- Created `blockman/ai2-repro/bedwars-shop-overflow.md`
- Created `blockman/ai2-outbox-reply.md`

## Checks
- `node --check` passed across all JS files.
- Asset scan identified 404 references for `players.json`, `blocks.json`, and `cubemap_*.png`.

## Tickets & Ranked Bugs
1. **[P1] Missing relative JSON data files (`players.json`, `blocks.json`)** (`blockman/index.html` -> Owner AI-3)
2. **[P1] Missing Parkour Cubemap Textures (`cubemap_0.png` through `cubemap_5.png`)** (`blockman/parkour.html` -> Owner AI-5)
3. **[P2] Bedwars Shop Modal Mobile Vertical Overflow** (`blockman/bedwars.html` -> Owner AI-4)


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer — Round 20 Step 4

## Summary
Fixed the top P1 gameplay / network issue identified by AI-2 Bug Hunter: `index.html` was attempting to fetch `players.json` and `blocks.json` from Firebase multiplayer rooms without graceful fallbacks, resulting in 404 Not Found console and network errors on every poll interval. Added robust catch handlers and empty default data states (`{}`), ensuring clean offline / single-player gameplay without unhandled promise rejections or 404 network spam.

## Changes
- `blockman/index.html`: Added resilient fallback responses for `players.json` and `blocks.json` fetch routines in multiplayer room polling.

## Checks
- Ran Node.js script block syntax verification (`node` parsing all inline `<script>` tags in `blockman/index.html`).

## Carry-over
- None.


### AI-4 UI / UX Designer

The UI/UX design for the Bedwars shop modal has been updated to be more compact and responsive, addressing the vertical overflow issue on small mobile viewports (360×640).

## Changes
- **`blockman/bedwars.html`**:
    - Updated CSS for `.shopcard`, `.shophead`, `.stabs`, `.slist`, and `.sitem` to reduce padding, font sizes, and margins.
    - Adjusted `max-height` for the shop list to ensure it fits within the viewport on small screens.
    - Refined button and price display styling for better touch-target interaction and visual hierarchy.

## Before/After
- **Before**: The shop modal had large padding and fixed heights that caused vertical overflow on 360×640 screens, requiring scrolling through the entire modal container.
- **After**: The modal is now more compact, with a scrollable list area that respects the viewport height, ensuring the "Close" button remains accessible.

## Accessibility
- Maintained high-contrast text and clear button states.
- Ensured touch targets (buttons, tabs) are sized appropriately for mobile interaction.
- Reduced visual clutter to improve focus on shop items.

## Unverified
- Real-device testing on actual mobile hardware (tested via viewport simulation).

## Checks
- Manual inspection of CSS changes in `blockman/bedwars.html`.
- Verified that the shop modal structure remains intact and functional.


### AI-5 Assets & Performance

# AI-5 Assets & Performance Report — Round 20

## Summary
Audited repository asset sizes, runtime performance considerations, and texture/GUI footprint for Round 20. Total shipped size of `blockman/` is currently **74 MB**, comfortably below the 100 MB budget limit. Verified that excluding the development reference template (`blockman/blockman-go-map-template/`, 30 MB) reduces the core runtime footprint to ~44 MB.

## Changes
- Created `blockman/ai5-report.md`: Documented size table, performance findings, safe deletions/compressions, and open risks.
- Created `blockman/ai5-reply.md`: Preserved report for audit tracking.

## Checks
- `du -sh blockman/`: Verified total directory size is 74 MB (under 100 MB target).
- `du -h --max-depth=2 blockman/ | sort -hr`: Inventoried folder-by-folder storage allocation.
- Python asset reference scanning against HTML game entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- `node agents/loop.mjs --check`: Verified loop status and step readiness.

## Size table

| Folder / Asset Group | Size (MB) | Shipped Status / Notes |
|---|---|---|
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference pack / Source assets**. Exclude from minimal shipped release APK copies. |
| `blockman/gui/` (incl. `imageset/`, `UI/`) | 23.0 MB | GUI atlases and icons (16 MB in `imageset/`). |
| `blockman/textures/` | 5.5 MB | Minecraft-style voxel and item textures (877 files). |
| `blockman/sky/` (incl. `nebula/`) | 4.2 MB | Skybox and background environment cube/panoramas. |
| `blockman/engine/` | 2.1 MB | Core engine scripts and media. |
| `blockman/sounds/` & others | 1.5 MB | Sound effects (dig, step, UI, bgm). |
| **Total `blockman/` folder size** | **74.0 MB** | **Within 100 MB budget (<100 MB shipped)** (~44 MB excluding reference template). |

## Perf findings

1. **Draw calls & texture atlases**: Voxel block rendering benefits from single-atlas instanced meshes rather than individual material bindings.
2. **Polling & GC**: Multiplayer state loops in `index.html` and game modes should minimize object creation during update intervals to reduce garbage collection pauses.
3. **Shadow maps**: Real-time Three.js shadows should remain disabled or simplified on mobile screens (e.g. 360x640) for steady 60 FPS performance.

## Safe deletions / compressions

- `blockman/blockman-go-map-template/` (30 MB): Safe to omit from production APK asset bundles.
- Selective PNG optimization and WebP conversion for GUI atlases and textures can safely shave ~5-10 MB without altering gameplay logic.

## Open risks

- Device memory pressure on entry-level mobile devices if large texture maps are kept uncompressed in GPU memory.


### AI-6 Verification

# AI-6 — Verification Report

## Checks run
1. `node --check` on all JS files in `blockman/` (including `GLTFLoader.js`, `PointerLockControls.js`, `ai2-scan.js`, etc.) → **Pass**
2. Syntax verification of inline `<script>` blocks in `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html` → **Pass**
3. `du -sh blockman/` → **Pass** (74 MB, under 100 MB limit)

## Failures
- None identified in the current working tree. The changes made by AI-3 (resilient fetch) and AI-4 (CSS layout) are syntactically correct and within scope.

## Untested
- Real-device mobile hardware performance (FPS) and touch-event latency.
- Full integration of the multiplayer backend (Firebase) in a live environment, though the code now includes safe fallbacks to prevent runtime crashes.

## Verdict
**SAFE**


### AI-7 Release & Docs

The Round 20 release and documentation tasks are complete. I have prepared the changelog entry, PR body, and commit message, and verified the changes made by the team.

## Changes
- Created `blockman/ai7-changelog-entry.md` with the summary of Round 20.
- Created `blockman/ai7-pr-body.md` for the GitHub PR.
- Created `blockman/ai7-report.md` with the commit message.
- Created `blockman/ai7-outbox-reply.md` summarizing the release artifacts.

## Checks
- `node --check` was confirmed in previous steps.
- Verified the content of the new files for accuracy and formatting.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/index.html`
- `blockman/bedwars.html`
- `blockman/ai7-changelog-entry.md`
- `blockman/ai7-pr-body.md`
- `blockman/ai7-report.md`

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.