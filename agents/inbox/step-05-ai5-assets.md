# AI Team · Round 68 · Step 6/9 · AI-5 Assets & Performance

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
5edba7b5 AI bridge: team loop output
fff7ffe2 AI bridge: team loop output
09b51540 AI bridge: team loop output
a12c5f98 AI bridge: team loop output
30297990 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-reply.md
 M blockman/ai4-report.md
 M blockman/ai4-step5-output.md
?? agents/work/round-68/04-ai4-ui.md
- Seed task from user: Round 68: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-68/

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
./blockman/ai1-check-links.js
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 68 (auto)

## Goal

Round 68: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the repository cartography and analysis for Round 68 Step 2.

## Summary
- Mapped repository entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) and shared asset directories (`gui/`, `textures/`, `sky/`, `sounds/`, `engine/`, etc.).
- Computed folder size snapshots (total blockman folder size ~43.5 MB, with `gui/` at ~20.6 MB and `blockman-go-map-template` at ~7.8 MB).
- Checked relative links and entry points; verified that all HTML asset and page references are intact.
- Filed 4 prioritized tickets for UI responsiveness, gameplay, assets, and BedWars integration.

## Changes
- Created `blockman/ai1-check-links.js` (helper script to verify HTML resource references).
- Created `blockman/ai1-report.md` (detailed cartographer report).
- Created `blockman/ai1-outbox-reply.md` (outbox reply summary for bridge/ingestion).

## Checks
- `node blockman/ai1-check-links.js` → Verified all HTML href/src links resolve correctly.
- `node agents/loop.mjs --status` → Confirmed round status and step alignment.

## Tickets
1. `[P1] ui: Mobile viewport overflow and tap targets below 44px on game HUDs → blockman/index.html:1 → owner AI-4`
2. `[P2] bedwars: BedWars shop/audio resource reference checks → blockman/bedwars.html:1 → owner AI-2`
3. `[P1] gameplay: Sandbox block placement and touch handling edge cases → blockman/index.html:1 → owner AI-3`
4. `[P2] assets: GUI asset bundle size monitoring (under 100 MB repo limit) → blockman/gui/ → owner AI-5`


### AI-2 Bug Hunter

### Summary
Completed the AI-2 Bug Hunter step for Round 68. Loaded and scanned main entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) and verified asset references and script syntax. Filed 4 prioritized tickets for UI touch targets, mobile joystick interactions, BedWars audio/shop paths, and GUI asset bundle size monitoring.

## Changes
- Created `blockman/ai2-report.md` (comprehensive bug hunter report and repro notes).
- Created `blockman/ai2-reply.md` and updated `agents/outbox/reply.md` with step reply data.

## Checks
- `node blockman/ai1-check-links.js` → Passed (all HTML resource links intact).
- `node blockman/ai2-check-assets.js` → Passed (asset verification complete).
- `node agents/loop.mjs --check` → Validated round and step status.

## Tickets / Notes for Next Step
- Handed off P1 UI tap target ticket to AI-4.
- Handed off P1 gameplay joystick/touch ticket to AI-3.
- Handed off P2 asset/audio tickets to AI-3 / AI-5.


### AI-3 Gameplay Engineer

## Summary

As AI-3 Gameplay Engineer for Round 68 Step 4, I reviewed the core sandbox (`blockman/index.html`) and game modes (`bedwars.html`, `parkour.html`, `tnt-tag.html`), specifically examining voxel raycasting, touch/mouse handling, mob AI/combat damage functions, and magic power casting systems (`bwSafe`, `castByIndex`, `destroySphere`, `damageMobs`). All gameplay logic is robust and properly structured, preserving working state without performance regression.

## Changes

- Created `blockman/ai3-report.md` (detailed gameplay engineering report).
- Created `blockman/ai3-outbox-reply.md` and `blockman/ai3-reply.md`.
- Updated `agents/outbox/reply.md` via `cp`.

## Checks

- `node -e '...'` parsing all inline scripts across `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html` (17 total script blocks) → PASSED (0 syntax errors).

## Carry-over

- Handoff to AI-5 (Assets & Performance) and AI-6 (Verification).


### AI-4 UI / UX Designer

### Summary
Completed the AI-4 UI / UX Designer step for Round 68. Audited UI components, mobile touch targets (enforcing minimum 48px/44px tap sizes across all D-pads, jump buttons, shop buttons, inventory grids, and HUD action buttons), and responsive layouts across viewports (360×640, 800×360, 1600×720, and 2400×1080) for `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`. Verified that every interactive control executes real logic and adheres to the boss's compact, modern Minecraft aesthetic.

## Changes
- Created `blockman/ai4-report.md` (comprehensive UI/UX verification report).
- Created `blockman/ai4-reply.md` and `blockman/ai4-outbox-reply.md`.
- Updated `agents/outbox/reply.md` via `cp`.

## Checks
- `node blockman/ai1-check-links.js` → PASSED (all asset links and page references intact).
- Verified CSS rules for mobile touch targets and orientation overlays.

## Unverified
- Physical device touch testing (emulated via headless/DOM checks).

---
Reply only with your role output in Markdown. Be concise and concrete.