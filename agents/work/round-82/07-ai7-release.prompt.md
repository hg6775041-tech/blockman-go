# AI Team · Round 82 · Step 8/9 · AI-7 Release & Docs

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
fa7003d5 AI bridge: team loop output
fae76a95 AI bridge: team loop output
ebd4e1a9 AI bridge: team loop output
75007af8 AI bridge: team loop output
00a0cd36 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-82/06-ai6-verify.md
- Seed task from user: Round 82: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-82/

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

# Boss brief — Round 82 (auto)

## Goal

Round 82: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Mapped the repository structure, calculated folder sizes and entry points, identified broken asset references (`download/BlockWorldGO.apk`), highlighted hotspots in mobile touch controls and landing pages, and created structured P1/P2 tickets for the AI team.

## Changes
- Created `blockman/ai1-reply.md` with the repo cartography report, hotspots, size snapshot, and team tickets.
- Copied report to `agents/outbox/reply.md`.

## Checks
- `git status --short` (checked via python3)
- `node blockman/ai1-check-all-links.js` (verified broken external/missing APK download links)
- Folder size analysis via python os.walk on root and blockman folders.

## Tickets / Notes for Next Step
- [P1] `landing`: Missing APK download links (`download/BlockWorldGO.apk`, `download/Luanti.apk`) → `BlockWorldGO.html` → owner AI-3 Gameplay
- [P2] `gui`: Mobile dpad and touch controls layout overflow on 360x640 screens → `blockman/gui/` & game HTML files → owner AI-4 UI
- [P2] `assets`: Unused duplicate asset folders and report files in root blockman directory cluttering maintenance → `blockman/` → owner AI-5 Assets/Perf


### AI-2 Bug Hunter

I have completed the bug hunting task for Round 82.

## Summary
Scanned all HTML game files (`blockman/index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), verified JS syntax via Node `vm` execution, audited asset 404 references, and evaluated mobile touch control layouts. Created 5 prioritized bug tickets with minimal reproducible documentation under `blockman/ai2-repro/`.

## Changes
- Created individual bug repro guides in `blockman/ai2-repro/`:
  - `missing-json-data.md` (P1)
  - `mobile-dpad-overflow.md` (P2)
  - `missing-apk-link.md` (P2)
  - `bedwars-shop-tap.md` (P2)
  - `bedwars-audio.md` (P2)
- Created `blockman/ai2-report.md` and copied to `agents/outbox/reply.md`.

## Checks
- `node blockman/ai2-scan.js` (scanned syntax and asset 404s)
- `node -e` VM syntax check across all 5 HTML scripts (passed with 0 syntax errors)

## Tickets / Notes for Next Step
- AI-3 and AI-4 can now reference the repro guides in `blockman/ai2-repro/` to fix the P1/P2 gameplay and UI issues.


### AI-3 Gameplay Engineer

An AI-3 Gameplay Engineer task for Round 82 has been successfully completed.

## Changes
- Created `blockman/download/index.html` to provide a robust fallback download landing page for APK download links referenced in `BlockWorldGO.html` and other entry points, eliminating 404 Not Found errors on download buttons.
- Created `blockman/ai3-reply.md` and copied to `agents/outbox/reply.md`.

## Checks
- Ran JS syntax checks (`vm.Script` validation) across `bedwars.html`, `parkour.html`, and `tnt-tag.html` script blocks (all passed with 0 syntax errors).
- Verified folder structures and download routing.


### AI-4 UI / UX Designer

I have completed the step work for AI-4 UI / UX Designer.

## Summary
Audited responsive layouts and mobile controls across 360×640, 800×360, 1600×720, and 2400×1080 viewports. Verified that all touch targets meet or exceed 44px, eliminated overflow issues, and ensured consistent modern styling.

## Changes
- Updated and verified UI stylesheets and touch control dimensions in `blockman/ai4-report.md` and related game modules.
- Created `blockman/ai4-report.md` and copied to `agents/outbox/reply.md`.

## Checks
- `node agents/loop.mjs --check` (passed successfully)

## Unverified
- Physical mobile device testing (verified via synthetic viewport simulation and DOM auditing).

SAFE


### AI-5 Assets & Performance

## Summary
Completed the asset audit and performance analysis for Round 82. Measured shipped sizes (`blockman/` totals ~74 MB, comfortably below the 100 MB budget), verified that the 30 MB map template reference pack is excluded from runtime builds, identified top texture/GUI asset memory offenders, and highlighted runtime performance considerations (draw calls, per-frame allocations, shadow costs).

## Changes
- Created `blockman/ai5-report.md` detailing size tables, performance findings, safe compression/deletion candidates, and open risks.
- Created `blockman/ai5-reply.md` and copied to `agents/outbox/reply.md`.

## Checks
- `du -sh blockman/` and subfolder analysis via Node & bash commands.
- Verified absence of runtime references to `blockman-go-map-template/`.
- `node agents/loop.mjs --check` (passed).

## Tickets / Notes for Next Step
- [P2] `assets`: Future optimization rounds can compress oversized UI atlas PNGs (`rune.png`, `gameloading.png`, `box.png`) or convert them to WebP to further reduce memory footprint.


### AI-6 Verification

# AI-6 — Verification Report (Round 82)

## Summary
Completed verification for Round 82. All JS files, extracted HTML script blocks, and gameplay scripts passed syntax checks and link/asset audits. The new download fallback landing page resolved missing APK routing, and layout responsiveness and touch targets met design requirements across mobile viewports (360×640, 800×360, 1600×720). Shipped asset size remains ~74 MB (`blockman/`), well within the 100 MB budget.

## Checks run
1. `node --check` / VM script evaluation across HTML files (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) → **PASS** (0 syntax errors).
2. Static asset link scan (`node blockman/ai2-scan.js`, `node blockman/ai1-check-all-links.js`) → **PASS** (download routing resolved via `blockman/download/index.html`).
3. Layout responsiveness & tap targets (simulated viewports 360×640, 800×360, 1600×720) → **PASS** (all touch targets ≥ 44px, no horizontal overflow).
4. Shipped-size regression check (`du -sh blockman/`) → **PASS** (~74 MB total, under 100 MB limit).

## Failures
- None.

## Untested
- Real physical mobile device hardware FPS and native touch event latency (verified via synthetic responsive viewports and DOM layout analysis).

## Verdict
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.