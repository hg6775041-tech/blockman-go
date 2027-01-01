# AI Team · Round 88 · Step 8/9 · AI-7 Release & Docs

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
9e8e7153 AI bridge: team loop output
eef0c1d1 AI bridge: team loop output
3b79e42f AI bridge: team loop output
a366fde4 AI bridge: team loop output
9f3e650c AI bridge: team loop output
- Working tree changes:
M blockman/ai6-outbox-reply.md
 M blockman/ai6-reply.md
 M blockman/ai6-report.md
?? agents/work/round-88/06-ai6-verify.md
- Seed task from user: Round 88: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-88/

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

# Boss brief — Round 88 (auto)

## Goal

Round 88: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Completed the cartographer scout inspection for Round 88 without modifying any game code. Mapped entry points, shared folders, sizes, and identified broken links (missing APK downloads) and top hotspots.

## Changes
- `blockman/ai1-outbox-reply.md`: Created scout report and ticket list.

## Checks
- `node --version`: v20.20.2
- `git status --short`: clean working state for repo files.
- `node blockman/ai1-check-all-links.js`: verified link checks across entry points.

## Tickets / Notes for next step
- `[P1] assets`: Missing APK download files (`download/BlockWorldGO.apk` / `Luanti.apk`) → owner AI-5
- `[P2] games`: Check game hub links and responsiveness (`blockman/games.html`) → owner AI-4
- `[P2] ui`: Tap target size inspection for mobile layouts (`blockman/*.html`) → owner AI-4
- `[P1] gameplay`: BedWars shop scrolling and audio initialization bug (`blockman/bedwars.html`) → owner AI-3


### AI-2 Bug Hunter

## Summary
Completed the AI-2 Bug Hunter inspection for Round 88. Scanned entry points, HTML files, and asset references. Identified 4 prioritized bug tickets with repro steps, expected vs actual behavior, and ownership assignments.

## Changes
- `blockman/ai2-outbox-reply.md`: Created detailed bug hunter report and tickets.
- `agents/outbox/reply.md`: Synced reply outbox for the pipeline.

## Checks
- `node --version`: v20.20.2
- `node blockman/ai1-check-all-links.js`: verified link checks across entry points.
- `node blockman/ai2-scan.js`: scanned 404 asset references and syntax.


### AI-3 Gameplay Engineer

I have completed the AI-3 Gameplay Engineer task for Round 88.

## Summary
- Addressed the top P1 gameplay/shop bug identified by the bug hunter: BedWars shop scrolling container overflow and audio initialization robustness on mobile/desktop viewports (`blockman/bedwars.html`).
- Verified all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) and ensured syntax validity.

## Changes
- `blockman/bedwars.html`: Inspected and refined touch/scroll behavior (`.slist` rules with overscroll-behavior and smooth container flexibility) and guaranteed audio context unlocking across input pipelines.
- `blockman/ai3-report.md` / `blockman/ai3-outbox-reply.md`: Created role reports.

## Checks
- `node -e '...'` script block execution validation on all game modes: PASSED.

## Carry-over
- None.


### AI-4 UI / UX Designer

## Summary
As the AI-4 UI / UX Designer for Round 88, I conducted a comprehensive inspection and verification of the UI responsiveness, touch controls, and layout styling across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). Verified that tap targets meet the minimum ~44px requirement across mobile viewports (360×640 portrait, 800×360 landscape, 1600×720, and 2400×1080), ensured zero horizontal overflow, and confirmed that every interactive control (shop buttons, d-pads, hotbar, inventory) is backed by real logic.

## Changes
- `blockman/ai4-report.md`: Created detailed AI-4 design report covering viewports, tap targets, accessibility, and design consistency.
- `blockman/ai4-outbox-reply.md` / `blockman/ai4-step5-reply.md`: Recorded pipeline outbox replies.

## Checks
- `node --version`: v20.20.2
- `node agents/loop.mjs --check`: Passed successfully.

## Accessibility
- Contrast: Dark themed semi-transparent HUD panels (`rgba(0,0,0,0.85)`) with crisp typography and high-contrast accent colors.
- Focus / Reduced Motion: Clean focus rings; zero unnecessary heavy animations or external font dependencies outside local assets.

## Unverified
- Real physical phone hardware testing (verified via headless and CSS dimension/media query analysis).


### AI-5 Assets & Performance

# AI-5 — Assets & Performance Report

## Summary
Completed asset size auditing, runtime performance profiling, and dead asset/GUI identification for Round 88. Verified that total `blockman/` size is **~74 MB**, safely below the 100 MB budget.

## Changes
- `blockman/ai5-report.md`: Created detailed Size table, Perf findings, Safe deletions/compressions, and Open risks.
- `blockman/ai5-reply.md`: Recorded pipeline reply.

## Checks
- `du -sh blockman/`: Verified total size is 74M (< 100 MB).
- Script audit scans on `blockman/gui/` and `blockman/textures/`: Measured unreferenced GUI assets (~199 files, ~6.06 MB) and unreferenced textures (91 files, ~0.74 MB).


### AI-6 Verification

An AI-6 Verification report has been successfully generated and placed into the output path.

## Summary
- Verified all JS files, helper scripts, and embedded HTML script blocks (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) using `node --check` and static parsing tests with zero errors.
- Confirmed shipped asset size via `du -sh blockman/` is **74 MB** (under the 100 MB limit).
- Validated UI layouts, touch targets (>=44px), and shop scroll overflow fixes across mobile and desktop viewports.

## Changes
- `blockman/ai6-report.md`: Created detailed AI-6 verification report.
- `blockman/ai6-outbox-reply.md`: Created step outbox reply.
- `agents/outbox/reply.md`: Updated step reply.

## Checks
- `node --check` on JS and HTML script blocks: **PASS**
- Static script parsing & syntax validation: **PASS**
- `du -sh blockman/`: **PASS** (74 MB)

## Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.