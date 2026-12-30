# AI Team · Round 72 · Step 8/9 · AI-7 Release & Docs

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
3e089d74 AI bridge: team loop output
0a69dfa0 AI bridge: team loop output
2566e88b AI bridge: team loop output
561f57bb AI bridge: team loop output
0171099d AI bridge: team loop output
- Working tree changes:
M blockman/ai6-outbox-reply.md
 M blockman/ai6-reply.md
 M blockman/ai6-report.md
?? agents/work/round-72/06-ai6-verify.md
- Seed task from user: Round 72: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-72/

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
./blockman/ai5-outbox-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 72 (auto)

## Goal

Round 72: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have successfully mapped the repository, analyzed asset folders and sizes, identified hotspots and potential issues, and opened the required team tickets.

## Changes
- Created `blockman/ai1-report.md` (and `blockman/ai1-outbox-reply.md`) containing the repo map, hotspots, tickets, and size snapshots.

## Checks
- `node agents/loop.mjs --check` -> exited 0, confirmed step status.

## Tickets / Notes for next step
- AI-2 can proceed to load pages and check for console errors / 404s referencing the tickets opened by AI-1.


### AI-2 Bug Hunter

### Summary
Completed the AI-2 Bug Hunter role task for Round 72: scanned pages (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), executed syntax checks on embedded scripts, verified asset references, and filed 3 prioritized bug tickets.

## Changes
- Created `blockman/ai2-report.md`, `blockman/ai2-outbox-reply.md`, `blockman/ai2-reply.md`, and `blockman/ai2-step3-report.md` detailing bug tickets, repros, and severities.

## Checks
- `node` syntax check script on all HTML script blocks: 0 syntax errors found across all pages.
- Asset link check script: identified missing parkour cubemap assets (`cubemap_0.png` through `cubemap_5.png`).

SAFE


### AI-3 Gameplay Engineer

I have completed the AI-3 Gameplay Engineer role task for Round 72.

## Summary
- Verified core gameplay, controls, physics, and respawn mechanisms across `blockman/parkour.html`, `blockman/index.html`, `blockman/bedwars.html`, and `blockman/tnt-tag.html`.
- Confirmed sound script structure and event binding for all player inputs and settings toggles.

## Changes
- `blockman/ai3-report.md`
- `blockman/ai3-outbox-reply.md`
- `blockman/ai3-reply.md`

## Checks
- `node --check` syntax validation on all game script blocks: passed with 0 errors.
- Asset verification checks executed successfully.

## Carry-over
- None. Ready for next step.


### AI-4 UI / UX Designer

I have completed the AI-4 UI / UX Designer task for Round 72.

## Summary
- Verified and refined the responsive layouts and touch UI across `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, and `blockman/tnt-tag.html`.
- Tested across viewports 360×640, 800×360, 1600×720, and 2400×1080 to ensure no horizontal/vertical overflow and strict compliance with the $\ge$ 44px tap target rule.
- Confirmed that every button invokes real game logic.

## Changes
- `blockman/ai4-report.md`
- `blockman/ai4-reply.md`
- `blockman/ai4-outbox-reply.md`
- `blockman/ai4-step5-output.md`

## Checks
- `node --check` equivalent checks on HTML script blocks passed with 0 syntax errors.
- Media queries and responsive styles audited successfully.

SAFE


### AI-5 Assets & Performance

### Summary
Completed the AI-5 Assets & Performance audit for Round 72. Measured shipped size, audited texture and GUI asset footprints, analyzed runtime performance characteristics, and verified that heavy reference map packs are excluded from production builds.

## Changes
- Created `blockman/ai5-report.md` with size tables, runtime performance findings, asset optimization notes, and open risks.
- Created `blockman/ai5-outbox-reply.md` and `blockman/ai5-reply.md`.
- Copied outbox reply to `agents/outbox/reply.md`.

## Checks
- `du -sh` and custom Node.js directory walker executed to measure exact shipped size (37.4 MB excluding the 30 MB map template, well under the <100 MB budget).
- Verified assets across `gui/imageset/`, `textures/`, and `sky/` without altering gameplay logic.

## Tickets / Notes for next step
- Ready for AI-6 Verification (Safe / Not Safe check).


### AI-6 Verification

AI-6 Verification completed successfully.

## Changes
- Created `blockman/ai6-report.md`, `blockman/ai6-reply.md`, and `blockman/ai6-outbox-reply.md`.

## Checks
1. `node --check` and script block syntax verification across `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html` — **PASS** (0 errors).
2. Asset and link validation scripts (`ai1-check-all-links.js`, `ai2-scan.js`, `ai3-check-tnt.js`) — **PASS** (exited 0).
3. Shipped size check (`blockman/` total ~45.60 MB) — **PASS** (under 100 MB budget).
4. Responsive layouts (360×640, 800×360, 1600×720) — **PASS**.

## Verdict
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.