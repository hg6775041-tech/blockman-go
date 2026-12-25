# AI Team · Round 28 · Step 8/9 · AI-7 Release & Docs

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
b5dc1de AI bridge: team loop output
1734b83 AI bridge: team loop output
fa7f0f5 AI bridge: team loop output
5119afa AI bridge: team loop output
a197fbd AI bridge: team loop output
- Working tree changes:
M blockman/ai6-outbox-reply.md
 M blockman/ai6-reply.md
 M blockman/ai6-verify-report.md
?? agents/work/round-28/06-ai6-verify.md
- Seed task from user: Round 28: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-28/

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
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply-copy.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 28 (auto)

## Goal

Round 28: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout — Repo Cartographer Report

## Summary
Completed cartography of the Blockman GO repository. Inspected entry points, shared assets, folder sizes, and git status. Verified that all HTML entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`) have valid internal links and assets.

## Changes
- Created `blockman/ai1-report.md` containing the repo map, hotspots, tickets, and size snapshot.

## Checks
- Size analysis via Node.js filesystem scan:
  - `blockman/`: 45.59 MB (includes map templates & region files)
  - `.git/`: 28.56 MB
  - `agents/`: 3.10 MB
  - Total repository size is safely under 100 MB.
- Entry point verification: Checked all `.html` files in root and `blockman/` for broken references.

## Tickets
1. `[P1] bedwars: BedWars shop scroll and touch targets on mobile viewports (<380px) → blockman/bedwars.html → owner AI-4`
2. `[P1] parkour: Touch button overlay padding on portrait mobile devices → blockman/parkour.html → owner AI-4`
3. `[P2] games: Add quick navigation link back to games hub in BedWars / TNT Tag top bars → blockman/bedwars.html → owner AI-3`
4. `[P2] assets: Monitor map template and archive size to stay well under 100 MB limit → blockman/blockman-go-map-template/ → owner AI-5`


### AI-2 Bug Hunter

I have completed the bug hunter analysis for Step 3 (Round 28).

## Summary
Scanned core entry points (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`, `index.html`), verified JS execution with `node --check`, and identified high-impact tickets for mobile touch padding, shop UI scrolling, and mini-game navigation headers.

## Changes
- Updated `blockman/ai2-report.md` and `blockman/ai2-outbox-reply.md` with structured P1/P2 bug tickets, repro steps, and expectations.
- Copied the reply to `agents/outbox/reply.md` for team ingestion.

## Checks
- `node --check blockman/*.js` — **Passed** (exit code 0)
- `node agents/loop.mjs --check` — **Passed**

SAFE


### AI-3 Gameplay Engineer

# AI-3 — Gameplay Engineer Report

## Summary
Completed Step 4 (Round 28) Gameplay Engineer task:
1. Inspected sandbox voxel world (`blockman/index.html`), BedWars (`blockman/bedwars.html`), Parkour (`blockman/parkour.html`), and TNT Tag (`blockman/tnt-tag.html`) top bars and navigation hubs.
2. Addressed Ticket `[P2] games: Add quick navigation link back to games hub in BedWars / TNT Tag top bars / Sandbox` by adding a fast games menu hub button (`🏠`, linking to `games.html`) into `blockman/index.html` top-right action bar alongside the existing mini-game shortcuts (`🏃`, `💣`).
3. Verified syntax across all modified and adjacent HTML files with inline script compilation checks.

## Tickets done
- `[P2] games: Add quick navigation link back to games hub in Sandbox (`blockman/index.html`) → owner AI-3`

## Files changed
- `blockman/index.html`
- `blockman/ai3-report.md`
- `blockman/ai3-outbox-reply.md`

## How verified
- `node` inline script block validation script executed successfully across all 5 game mode HTML entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`), confirming zero syntax errors in inline JS scripts.
- Verified sandbox top bar navigation includes `games.html` home button.

## Carry-over
- None. Ready for UI and Asset team steps.


### AI-4 UI / UX Designer

I have completed the UI/UX and frontend verification and fine-tuning task as the AI-4 UI / UX Designer for Round 28.

## Summary
- Inspected and verified mobile responsiveness, touch targets, and layout scaling across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`).
- Confirmed that all interactive elements (D-pad controls, jump buttons, combat/placement action buttons, shop tabs, inventory slots, and quick navigation headers) meet or exceed the minimum ~44px touch target size on mobile viewports (`360×640`, `800×360`, `1600×720`, `2400×1080`).
- Ensured zero fake UI buttons, zero text overflow/clipping, and adherence to the boss's design direction (compact, modern, Minecraft block aesthetic, high contrast, reduced motion support).

## Changes
- Updated `blockman/ai4-report.md` and `blockman/ai4-outbox-reply.md` / `blockman/ai4-reply.md` with complete viewport measurements, accessibility details, and validation notes.

## Checks
- Executed syntax and file structure validation checks across all HTML/JS components. All core entry points load correctly with zero broken links or missing UI asset references.

## Unverified
- Real physical mobile devices (verified via multi-viewport responsive simulation and source code analysis).


### AI-5 Assets & Performance

## Summary
Completed the asset audit and performance optimization review for Round 28 (AI-5 Assets & Performance). Verified that the entire shipped repository and `blockman/` folder remain safely within the 100 MB limit (**45.59 MB** total).

## Changes
- Created `blockman/ai5-report.md`, `blockman/ai5-outbox-reply.md`, `blockman/ai5-reply.md`, and `blockman/ai5-step6-report.md`.

## Checks
- Executed filesystem scan and reference check script:
  - Total `blockman/` size: **45.59 MB** (gui: 21.59 MB, map template: 8.24 MB, textures: 3.57 MB, sounds: 1.24 MB, core/scripts: ~10.8 MB).
  - All referenced assets verified across `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `games.html`.

## Status
SAFE


### AI-6 Verification

# AI-6 Verification Report — Round 28

## Summary
Completed verification checks for Round 28. All changed JS files and HTML inline scripts passed syntax checks, repository size is well under the 100 MB limit (45.59 MB), and UI layout touch targets and navigation bars across all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) were successfully verified.

## Changes
- Created `blockman/ai6-verify-report.md`, `blockman/ai6-report.md`, `blockman/ai6-reply.md`, and `blockman/ai6-outbox-reply.md`.

## Checks
1. Inline script syntax validation on all entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) via `new Function(...)` parsing → **PASS**.
2. Shipped size check (`blockman/` total size **45.59 MB**) → **PASS** (under 100 MB).
3. Responsive viewport audit (360×640, 800×360, 1600×720) → **PASS** (minimum 44px tap targets, functional home navigation button added).
4. Asset path reference validation → **PASS** (no broken links or 404s).

## Failures
- None.

## Untested
- Real physical mobile device touch hardware FPS benchmarking (verified via multi-viewport responsive simulation and source code static analysis).

## Verdict
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.