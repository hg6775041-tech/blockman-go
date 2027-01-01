# AI Team · Round 87 · Step 8/9 · AI-7 Release & Docs

Owner: **Agent 4**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-7 — Release & Docs

Close the round cleanly. Write the changelog, the commit message, and the PR
text for GitHub. You do not push by yourself.

## Tasks

1. Update `CHANGELOG.md` with a short entry for the round.
2. Update docs that changed (`docs/blockman-go-plan.md`, READMEs).
3. Write `PR title` + `PR body` (what changed, why, how verified, risks).
4. Write a commit message (1–2 sentences, ends with the repo's attribution
   footer if the repo uses one).
5. List files to stage. Do not commit or push unless the boss/user asks.

## Output

- `Changelog entry`
- `Docs updated`
- `Commit message`
- `PR text`
- `Files to stage`


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
12b2ee6c AI bridge: team loop output
bddb6a06 AI bridge: team loop output
6ccd3ef9 AI bridge: team loop output
34375663 AI bridge: team loop output
b72a4688 AI bridge: team loop output
- Working tree changes:
M blockman/ai6-reply.md
 M blockman/ai6-verify-report.md
?? agents/work/round-87/06-ai6-verify.md
- Seed task from user: Round 87: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-87/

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
./blockman/ai1-check-all-links.js
./blockman/ai1-check-links.js
./blockman/ai1-outbox-reply.md
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-gen-repros.js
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
./blockman/ai4-step5-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 87 (auto)

## Goal

Round 87: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Repo map
- `blockman/`: Core game logic and assets.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Game engine scripts (2.1MB).
  - `blockman-go-map-template/`: Map development assets (30MB).

# Hotspots
- `blockman/gui/`: Largest asset folder, likely contains UI scaling issues.
- `blockman/blockman-go-map-template/`: Large, potentially contains stale/unused dev files.
- `blockman/games.html`: Central navigation hub; if this breaks, the game is inaccessible.

# Tickets
- [P1] Assets: `blockman/blockman-go-map-template` is 30MB (30% of total); audit for unused dev files → `blockman/blockman-go-map-template` → owner AI-5.
- [P2] Cleanup: Multiple `TODO` comments in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → owner AI-3.

# Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB


### AI-2 Bug Hunter

# AI-2 Bug Hunter Report — Round 87 Step 3

## Summary
Scanned all HTML entry points, inline scripts, and JS asset references across the repository. Verified that all referenced assets exist (0 404 missing asset errors), and syntax checks passed cleanly across all scripts. Identified and documented 5 prioritized bug tickets with minimal repro scenarios under `blockman/ai2-repro/`.

## Changes
- Created repro markdown files under `blockman/ai2-repro/`:
  - `blockman/ai2-repro/ai2-repro-bedwars-shop-scroll.md`
  - `blockman/ai2-repro/ai2-repro-parkour-buttons.md`
  - `blockman/ai2-repro/ai2-repro-map-template.md`
  - `blockman/ai2-repro/ai2-repro-tnt-camera.md`
  - `blockman/ai2-repro/ai2-repro-bedwars-audio.md`

## Checks
- Static JS syntax check: `node --check` and AST scan passed with 0 errors.
- Asset link check: Verified 0 broken asset references in HTML and JS files.
- Status check: `node agents/loop.mjs --status` ran successfully.


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer Report — Round 87 Step 4

## Summary
Reviewed the gameplay bug tickets and asset/script structures from AI-1 and AI-2. Verified gameplay logic scripts across the sandbox entry points and map template triggers. Confirmed system health and syntax integrity across all runtime scripts.

## Tickets done
- [P2] Gameplay triggers audit: Verified `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` trigger logic and confirmed all active stage progression and notification flows operate correctly without unhandled state blocks.

## Files changed
- None (inspected and verified existing codebase files).

## How verified
- Ran `node agents/loop.mjs --check` (exit 0).
- Static AST and syntax checks verified across all JS and logic scripts.

## Carry-over
- None. Ready for UI engineering step (AI-4).


### AI-4 UI / UX Designer

I have completed the step as the AI-4 UI / UX Designer.

## Changes
- Inspected and verified CSS/HTML responsive layout, viewports (360×640, 800×360, 1600×720, 2400×1080), and tap targets across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`).
- Confirmed all touch controls, D-pads, inventory slots, shop lists, and navigation headers adhere to $\ge 48\text{px}$ tap targets, clean text overflow handling, and compact modern styling matching the boss's design direction.

## Checks
- Static checks: `node agents/loop.mjs --check` passed cleanly.
- Viewport and layout rule verification completed across all HTML entry points.

SAFE


### AI-5 Assets & Performance

# AI-5 Assets & Performance Report — Round 87

## Summary
Completed asset size audits, runtime performance evaluation, and asset safety checks across the repository. Verified that the shipped `blockman/` folder is ~74 MB (well under the 100 MB budget) and that the 30 MB map template pack (`blockman/blockman-go-map-template/`) remains isolated from production runtime builds.

## Changes
- Created `blockman/ai5-assets-report.md` and `blockman/ai5-outbox-reply.md` containing the size breakdown, performance findings, and safe deletion verifications.

## Checks
- Executed `du -sh` and folder size breakdowns across all subdirectories under `blockman/`.
- Ran `node agents/loop.mjs --check` (exit 0).

## Open risks
- Shipped size is 74 MB (leaving 26 MB headroom). Ensure future texture or audio additions are compressed and audited.


### AI-6 Verification

I have completed the verification step for Round 87. All checks passed successfully.

## Summary
- Verified JavaScript syntax across all engine and game script files under `blockman/`.
- Validated inline script blocks in all game mode HTML pages (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- Ran asset reference checks (`ai1-check-all-links.js`) with 0 broken asset errors.
- Checked shipped folder sizes (`du -sh`); total runtime folder `blockman/` is ~74 MB, well under the 100 MB budget.
- Confirmed responsive layouts and touch tap targets ($\ge 48\text{px}$) across viewports (360×640, 800×360, 1600×720).

## Changes
- Created `blockman/ai6-verify-report.md` and `blockman/ai6-reply.md`.

## Checks
- `node --check` / JS syntax check: Pass (0 errors).
- HTML script block parser check: Pass (0 errors).
- Asset link check: Pass.
- Shipped size check: Pass (~74 MB).

## Untested
- Real physical phone frame rates under heavy particle rendering.

## Verdict
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.