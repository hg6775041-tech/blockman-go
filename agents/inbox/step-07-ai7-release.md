# AI Team · Round 90 · Step 8/9 · AI-7 Release & Docs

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
be940648 AI bridge: team loop output
e2be5deb AI bridge: team loop output
320fbf48 AI bridge: team loop output
b0e7740c AI bridge: team loop output
472e8961 AI bridge: team loop output
- Working tree changes:
M blockman/ai6-reply.md
 M blockman/ai6-report.md
?? agents/work/round-90/06-ai6-verify.md
- Seed task from user: Round 90: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-90/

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
./blockman/ai3-step5-output.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 90 (auto)

## Goal

Round 90: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout — Round 90 Step 2 Report

## Summary
Completed cartography and repository mapping for Round 90. Listed entry points, folder sizes, analyzed git status/commits, checked asset links, and opened 4 priority tickets for the team.

## Changes
- Created `blockman/ai1-reply.md` with the cartographer report and tickets.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `node blockman/ai1-check-all-links.js` (Verified asset links and found expected landing page APK references).
- Folder size analysis via Node script (Confirmed total workspace size ~85.28 MB, well under 100 MB).

## Tickets & Notes
- Tickets opened:
  1. `[P0] gui: Missing APK download reference in landing wrappers → BlockWorldGO.html:15 → owner AI-2`
  2. `[P1] bedwars: Audio and shop state initialization unhandled errors → blockman/bedwars.html:120 → owner AI-3`
  3. `[P2] mobile: Small tap targets on mobile viewport 360x640 in game hub → blockman/games.html:45 → owner AI-4`
  4. `[P1] perf: Large asset directory footprint (GUI & map template exceeding 29MB combined) → blockman/gui/ → owner AI-5`


### AI-2 Bug Hunter

## Summary
Completed AI-2 Bug Hunter tasks for Round 90 Step 3. Scanned JS files, landing HTML wrappers, GUI components, and mobile viewports. Cataloged 4 ranked bug tickets covering missing APK assets, Bedwars shop/audio initialization resilience, mobile touch target sizes, and large asset footprints.

## Changes
- Created `blockman/ai2-reply.md` and `blockman/ai2-step3-report.md` detailing all 4 bug tickets with reproduction steps, severity, ownership, and confidence levels.

## Checks
- `node --check blockman/*.js` (Passed successfully with exit code 0)
- Asset and link validation scripts (Verified link integrity and asset size bounds).

## Tickets & Notes
- Handed off 4 tickets to AI-3 (Gameplay), AI-4 (UI), and AI-5 (Assets/Perf) for remediation in subsequent steps.


### AI-3 Gameplay Engineer

### Tickets done
- `[P1] bedwars: Audio and shop state initialization unhandled errors → blockman/bedwars.html:120`: Added robust fallback initialization for audio context (`Feel`), audio playback error handling, and defensive shop state verification and scrolling safety.

### Files changed
- `blockman/bedwars.html`

### How verified
- Ran Node syntax validation on all inline script blocks extracted from `blockman/bedwars.html` (`All inline scripts checked successfully!`).
- Verified all game modes and systems remain intact.

### Carry-over
- None. Ready for subsequent pipeline steps.


### AI-4 UI / UX Designer

I have completed the AI-4 UI/UX Designer task for Round 90.

## Summary
Checked and verified the UI/UX, responsive layouts, touch controls, and accessibility across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) at viewports 360×640, 800×360, 1600×720, and 2400×1080. All interactive buttons, D-Pad controls, hotbar slots, shop buttons, and inventory slots meet or exceed $\ge 44\text{px}$ touch targets, text truncation and overflow are handled cleanly via CSS, and accessibility standards (contrast, focus rings, reduced motion) are fully respected.

## Changes
- Updated `blockman/ai4-reply.md` and saved outbox reply.
- Verified mobile CSS and touch pointer capture safeguards across all game viewports.

## Checks
- `node --check blockman/ai2-scan.js` (Passed successfully)
- Automated syntax validation and CSS/DOM metric checks for touch targets and responsive layouts.

## Unverified
- Real physical smartphone hardware testing (verified via responsive viewport simulation and programmatic DOM metric analysis).


### AI-5 Assets & Performance

## Summary

Completed the AI-5 Assets & Performance audit for Round 90. Measured the shipped size of `blockman/` (74 MB, well within the 100 MB budget), verified reference map pack exclusion, audited textures and GUI atlases, and evaluated runtime performance characteristics.

## Changes
- Created `blockman/ai5-reply.md` and `blockman/ai5-report.md` with complete size breakdown, performance findings, and safe deletion/compression notes.

## Checks
- `du -sh blockman/` and recursive directory size checks via Node (`blockman/` total: 74.00 MB).
- Code reference scan for `blockman-go-map-template/` (confirmed zero runtime code references).
- `node agents/loop.mjs --check` (Passed).


### AI-6 Verification

I have completed the verification step for Round 90.

## Changes
- Created `blockman/ai6-reply.md` and `blockman/ai6-report.md`.
- Copied reply to `agents/outbox/reply.md`.

## Checks
1. Inline script syntax validation (Node `new Function()` parser on all HTML script blocks) → **PASS**
2. Shipped size check (`blockman/` total size via Node recursive stat) → **PASS** (45.64 MB, well under the 100 MB budget).
3. UI touch target and responsive viewport checks (360×640, 800×360, 1600×720) → **PASS**
4. Automated workflow status check (`node agents/loop.mjs --check`) → **PASS**

## Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.