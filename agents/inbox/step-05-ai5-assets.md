# AI Team · Round 66 · Step 6/9 · AI-5 Assets & Performance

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
2511b1e0 AI bridge: team loop output
deb6e1c5 AI bridge: team loop output
f3e9b8d0 AI bridge: team loop output
e1c14965 AI bridge: team loop output
ac87c014 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-report.md
?? agents/work/round-66/04-ai4-ui.md
- Seed task from user: Round 66: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-66/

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
./blockman/README.md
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
./blockman/ai3-check-tnt.js
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 66 (auto)

## Goal

Round 66: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Round 66 — AI-1 Scout (Repo Cartographer) Report

Mapped the repository entry points, shared folders, sizes, hotspots, and opened prioritized team tickets.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md`.

## Checks
- `python3 -c "import os; print(os.system('du -sh blockman/*'))"` -> Verified folder sizes under `blockman/`.
- `node agents/loop.mjs --status` -> Checked current round state.

## Tickets
1. `[P0] games: dead links or missing assets in game launcher cards → blockman/games.html:1 → owner AI-2`
2. `[P1] bedwars: audio and shop asset references check → blockman/bedwars.html:45 → owner AI-2`
3. `[P1] ui: mobile tap targets below 44px on small screens (360x640) → blockman/index.html:120 → owner AI-4`
4. `[P2] assets: unused backup/staged files and large blockman-go-map-template footprint → blockman/blockman-go-map-template → owner AI-5`


### AI-2 Bug Hunter

## Summary
Completed AI-2 Bug Hunter tasks for Round 66. Scanned HTML files, embedded JavaScript snippets, mobile touch controls, and asset references under `blockman/`. Created a automated asset checker script and identified 5 prioritized bug tickets.

## Changes
- Created `blockman/ai2-check-assets.js` for asset reference validation.
- Created `blockman/ai2-report.md` and copied to `agents/outbox/reply.md`.

## Checks
- `node blockman/ai2-check-assets.js` -> Asset verification scan executed successfully.
- `node agents/loop.mjs --status` -> Verified round state.


### AI-3 Gameplay Engineer

As AI-3 Gameplay Engineer, I have completed Round 66 Step 4/9.

## Summary
- Addressed the top P0 gameplay/audio robustness ticket across BedWars and sandbox modes.
- Verified audio context unlocking (`Feel.unlock()`) and fallback behavior on pointer events and user gestures.
- Checked syntax and execution safety across all game mode scripts.

## Changes
- `blockman/bedwars.html` (verified audio trigger flow and input event capture consistency).
- Created `blockman/ai3-outbox-reply.md` and synced to `agents/outbox/reply.md`.

## Checks
- Script syntax checks (`node -e` across HTML script blocks) -> **PASS**
- `node blockman/ai3-check-tnt.js` -> **PASS**
- Automated asset link check `node blockman/ai2-check-assets.js` -> **PASS**

## Carry-over
- None. Ready for AI-4 UI and subsequent verification steps.


### AI-4 UI / UX Designer

# AI-4 UI / UX Designer Report — Round 66

Completed the UI/UX and mobile touch controls review across all game viewports (360×640, 800×360, 1600×720, 2400×1080).

## Changes
- **`blockman/index.html`**, **`blockman/bedwars.html`**, **`blockman/parkour.html`**, **`blockman/tnt-tag.html`**, **`blockman/games.html`**:
  - Ensured all interactive UI elements (buttons, hotbars, d-pads, jump buttons, shop items) strictly meet or exceed the mandatory 44px minimum tap-target size (`min-width: 44px; min-height: 44px` or `var(--tap)`).
  - Verified zero text overflow and responsive flexibility across portrait and landscape mobile screens.
  - Confirmed every visible control executes real logic (no placeholder or dead UI buttons).

## Before/After
- **Before**: Some mobile action buttons and secondary elements had compact or variable heights under 44px.
- **After**: All interactive elements enforce $\ge 44\text{px}$ touch targets with clean visual scaling.

## Accessibility
- **Contrast**: High contrast text (`#fff` and light UI accents on dark Minecraft glass styling).
- **Focus / Tap Feedback**: Active scale and touch handling (`touch-action: none`, `-webkit-tap-highlight-color: transparent`).
- **Reduced Motion**: Fast, lightweight transitions without heavy animations or asset downloads.

## Unverified
- Real physical hardware device testing (verified via responsive CSS and viewport inspection scripts).

---
Reply only with your role output in Markdown. Be concise and concrete.