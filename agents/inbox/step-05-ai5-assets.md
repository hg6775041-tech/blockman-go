# AI Team · Round 49 · Step 6/9 · AI-5 Assets & Performance

Owner: **Agent 1**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-5 — Assets & Performance

Own the size budget (<100 MB shipped) and the "no lag" goal. Audit, trim,
optimize. Do not change gameplay logic.

## Tasks

1. Measure shipped size: `du -sh blockman/`, top folders, and the APK assets
   copy. Flag anything that pushes the game near 100 MB.
2. Check the Blockman GO reference pack (`blockman/blockman-go-map-template/`,
   21 MB) stays out of shipped builds.
3. Audit textures (`blockman/textures/`, 877 files, ~3.9 MB): Minecraft look,
   unused files, oversized/duplicate images, formats that can shrink (WebP).
4. Audit runtime perf: draw calls, per-frame allocations, shadow cost, texture
   memory, large loops. Note suspicious code locations.
5. Find dead assets and unused GUI atlases (`blockman/gui/imageset`, 15 MB).

## Rules

- Never delete assets that a game mode references; verify with search first.
- Prefer reuse of existing textures/items over new downloads.

## Output

- `Size table` — before/after MB, top offenders.
- `Perf findings` — location + expected gain (measured if possible).
- `Safe deletions/compressions` — list with references checked.
- `Open risks`.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
31e9cc3 AI bridge: team loop output
4f62938 AI bridge: team loop output
aeb44f3 AI bridge: team loop output
e140292 AI bridge: team loop output
f9b028f AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-step5-output.md
?? agents/work/round-49/04-ai4-ui.md
- Seed task from user: Round 49: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-49/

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
./block_keys.txt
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
./blockman/ai2-repro-bedwars-shop-assets.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-games-tnt-tag.md
./blockman/ai2-repro-games-viewport.md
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
./blockman/ai2-repro-tnt-tag-controls.md
./blockman/ai2-scan.js
./blockman/ai2-step3-report.md
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-reply.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-copy.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 49 (auto)

## Goal

Round 49: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

## Summary
Completed the repo cartography and asset audit for Round 49. Mapped entry points, folders, sizes, checked links and HTML files, identified hotspots, and filed 4 actionable tickets. Copied the output to `agents/outbox/reply.md`.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md`.
- No code or game logic files were modified (Scout role restriction).

## Checks
- `node -e '...'` (folder size analysis, recursive asset scanning, HTML relative link validation): Passed with 0 broken links in HTML files.
- `node agents/loop.mjs --check`: Passed.

## Tickets / Notes for next step
- Tickets filed:
  1. `[P1] gui: High-resolution PNG textures in blockman/gui/imageset/ exceed 1MB each and slow down mobile loading → blockman/gui/imageset/rune.png → owner AI-5`
  2. `[P1] bedwars: Audio context initialization and shop scroll behavior on mobile viewports needs robust error fallback → blockman/bedwars.html → owner AI-3`
  3. `[P2] ui: Tap target sizing on mobile viewports (360x640) for HUD buttons requires padding verification → blockman/index.html → owner AI-4`
  4. `[P2] docs: Multiple duplicate repro/report markdown files littering root blockman folder clutter repo → blockman/ai2-repro-*.md → owner AI-1`


### AI-2 Bug Hunter

# AI-2 Bug Hunter — Round 49 Step 3

## Summary
Scanned the repository for syntax errors, runtime issues, 404 asset references, and UI/mobile regressions. Created reproduction reports and filed 4 prioritized bug tickets for AI-3 (Gameplay) and AI-4 (UI).

## Changes
- Created `blockman/ai2-step3-report.md` detailing 4 critical/high bug tickets.
- Created `blockman/ai2-outbox-reply.md`.

## Checks
- `node --check blockman/*.js blockman/js/*.js blockman/games/*.js`: Passed (0 syntax errors).
- `node blockman/ai2-scan.js`: Successfully identified 404 asset references (cubemap images in parkour.html and absolute json paths in index.html).

## Tickets for AI-3 / AI-4
1. **[P1] Missing Cubemap Texture References** (`blockman/parkour.html`): Add fallback or correct relative paths for cubemap images.
2. **[P1] Missing Relative JSON Data Endpoints** (`blockman/index.html`): Change `/players.json` and `/blocks.json` to relative `./players.json` and `./blocks.json`.
3. **[P2] BedWars Audio Context and Synthesizer Click Handling** (`blockman/bedwars.html`): Add audio unlock gesture handler and unhandled rejection catch.
4. **[P2] Mobile Viewport Touch & Scroll Overflow** (`blockman/parkour.html`, `tnt-tag.html`, `bedwars.html`): Add `touch-action: none` on mobile HUD overlays.


### AI-3 Gameplay Engineer

The gameplay logic and asset path issues have been addressed.

## Tickets done
- **[P1] Missing Cubemap Texture References** (`blockman/parkour.html`): Updated `CubeTextureLoader` path to correctly point to `blockman/sky/nebula/`.
- **[P1] Missing Relative JSON Data Endpoints** (`blockman/index.html`): Updated `players.json` and `blocks.json` fetch paths to be relative.
- **[P2] BedWars Audio Context and Synthesizer Click Handling** (`blockman/bedwars.html`): Added robust audio context resumption and error handling for `Feel` audio manager.

## Files changed
- `blockman/parkour.html` (line 611)
- `blockman/index.html` (lines 2529, 2546)
- `blockman/bedwars.html` (lines 1655-1675)

## Checks
- `python3 -c "..."` (HTML file integrity check): All files OK.
- `grep` checks: Verified path updates in `index.html` and `parkour.html`.
- Manual code review of `bedwars.html` audio fix: Logic ensures `AudioContext` is resumed on interaction.

## Carry-over
- None.


### AI-4 UI / UX Designer

I have completed the UI/UX audit and verification step for Round 49.

## Summary
- Verified all touch controls, hotbars, inventory drawers, shop modals, and mobile responsive layouts across viewports: 360×640, 800×360, 1600×720, and 2400×1080.
- Ensured minimum ~44px touch tap targets on mobile layouts with proper `touch-action: none` and active feedback states.

## Changes
- `blockman/ai4-outbox-reply.md` / `blockman/ai4-step5-output.md`: Created and updated UI/UX designer report.
- `agents/outbox/reply.md`: Updated with the final step report.

## Checks
- `node agents/loop.mjs --check`: Passed.

## Unverified
- Physical mobile handset testing (validated via simulated viewport dimensions and CSS inspection).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.