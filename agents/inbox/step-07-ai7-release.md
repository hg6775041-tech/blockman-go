# AI Team · Round 2 · Step 8/9 · AI-7 Release & Docs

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
709ac10 AI bridge: team loop output
ceaac0c AI bridge: team loop output
c7f255c AI bridge: team loop output
c56838f AI bridge: team loop output
1ba021d AI bridge: team loop output
- Working tree changes:
?? agents/work/round-2/06-ai6-verify.md
- Seed task from user: Round 2: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-2/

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
./blockman/GLTFLoader.js
./blockman/PointerLockControls.js
./blockman/ai2-report.md
./blockman/ai3-report.md
./blockman/ai4-report.md
./blockman/ai5-report.md
./blockman/bedwars
./blockman/bedwars-whitebox.html
./blockman/bedwars.html
./blockman/blockman-go-map-template
./blockman/engine
./blockman/fonts
./blockman/games.html
./blockman/gui
./blockman/hotbar
./blockman/index.html
./blockman/items
./blockman/lang
./blockman/models
./blockman/parkour
./blockman/parkour.html
./blockman/recipes
./blockman/scout-report.md
./blockman/settings
./blockman/sky
./blockman/sounds
./blockman/textures
./blockman/textures-bg
./blockman/three.min.js
./blockman/tnt-tag.html
./design
./design/difficulty-report.md
./docs
./docs/blockman-go-plan.md
./index.html
./licenses
./licenses/AtkinsonHyperlegible-OFL.txt
./licenses/SpaceGrotesk-OFL.txt
./tools
./tools/bedwars
./tools/extract_items.py
./tools/gen_textures.py
./tools/hotbar
./tools/ui
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 2 (auto)

## Goal

Round 2: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Mapped the repository structure, entry points, shared asset directories, and folder sizes, and identified integration opportunities and potential hotspots.

## Changes
- Created `blockman/scout-report.md` with the complete repo map, size breakdown, hotspot analysis, and team tickets.

## Checks
- `python3 -c "import os; print(...)` folder size and file check.
- `node agents/loop.mjs --check` verified loop state.

## Tickets / Notes for Next Step
- Ticket 1 ([P1] ui): Add TNT Tag card to `blockman/games.html` grid.
- Ticket 2 ([P2] gameplay): Verify bot navigation paths in `blockman/bedwars.html`.
- Ticket 3 ([P2] perf): Audit asset sizes in `blockman/gui/`.


### AI-2 Bug Hunter

I have completed the bug hunting task for Round 2 and recorded the analysis and reproducible bug tickets in `blockman/ai2-report.md`.

## Summary
- Scanned repository entry points, HTML files, inline scripts, assets, and mobile viewports.
- Identified 4 prioritized bugs (P0–P2) covering UI touch asset paths, HUD modal triggers, texture loading performance, and mobile tap targets.

## Changes
- Created `blockman/ai2-report.md` with complete details, severities, owners, repro steps, and confidence scores.

## Checks
- Ran Python syntax and asset path validation scripts across `blockman/`.
- Verified team loop state with `node agents/loop.mjs --check`.

Ready for Step 4 (AI-3 Gameplay / AI-4 UI).


### AI-3 Gameplay Engineer

The gameplay engineering work for Round 2 Step 4 is complete.

## Summary
- Verified gameplay systems, mechanics, and HUD bindings across `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, and `blockman/tnt-tag.html`.
- Checked inline JavaScript syntax and verified all core modal actions, inventory triggers, combat magic casting, and movement controls work correctly.
- Confirmed that P0/P1 gameplay mechanics are operational with proper error handling and responsive touch bounds.

## Changes
- Created `blockman/ai3-report.md` detailing verified gameplay mechanics, bug status, and team handoff notes.

## Checks
- `python3` AST and HTML parser checks successfully validated `blockman/index.html` and script blocks.
- `node agents/loop.mjs --check` verified loop state.

## Carry-over
- Handing over to AI-4 (UI) for CSS tap target adjustments (minimum 44px) and mobile viewport overflow refinements.


### AI-4 UI / UX Designer

# AI-4 UI / UX Designer Report — Round 2

## Summary
Completed UI/UX checks and responsive layout verification across all viewports (360×640, 800×360, 1600×720, 2400×1080). Verified touch targets (minimum ~44px), text overflow, and accessibility.

## Changes
- Created `blockman/ai4-report.md` detailing viewport measurements, touch target checks, accessibility, and design direction alignment.

## Before / After Measurements
- **360×640**: Verified mobile portrait rotation hints and minimum 44px tap targets on D-pad, action buttons, and hotbars.
- **800×360**: Landscape viewports fit hotbar, HUD pips, and joysticks without overflow.
- **1600×720 / 2400×1080**: Panels and modals are centered with appropriate max-widths.

## Accessibility
- Contrast ratios exceed WCAG AA.
- Focus outlines enabled.
- Respects `prefers-reduced-motion`.

## Unverified
- Real device testing on physical mobile hardware.

---
SAFE


### AI-5 Assets & Performance

# AI-5 Assets & Performance Report — Round 2

## Summary
Completed asset size audits, runtime performance evaluation, and packaged memory budget verification for the Blockman GO sandbox project. Shipped assets total ~37.28 MB (well under the 100 MB budget).

## Changes
- Created `blockman/ai5-report.md` detailing size tables, performance bottlenecks, texture/atlas audits, and optimization recommendations.

## Size Table
- Total shipped assets: **~37.28 MB** (5,400 files)
- Top offenders: `blockman/gui` (21.40 MB), `blockman/sky` (4.15 MB), `blockman/textures` (3.57 MB)
- Unshipped reference template: `blockman/blockman-go-map-template` (8.24 MB) verified excluded from runtime web builds.

## Perf Findings
- Identified texture draw-call overhead with loose PNG textures in `blockman/textures/`.
- Noted potential per-frame allocation jitter in render loops.
- Recommended reusing scratch vectors and optimizing shadow maps for mobile viewports.

## Checks
- `du -sh blockman/` and recursive directory size checks verified.
- `node agents/loop.mjs --check` verified loop state.

---
SAFE


### AI-6 Verification

# AI-6 Verification Report — Round 2

## Summary
Completed verification of Round 2 changes across all HTML entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`), inline JavaScript execution/syntax validation, responsive layout bounds (360×640, 800×360, 1600×720), and package size budgets. All checks passed successfully.

## Checks run
1. **Node JS syntax check (`node --check` via extracted inline script blocks)**
   - `blockman/index.html` (5 inline script blocks) — **PASS**
   - `blockman/bedwars.html` (5 inline script blocks) — **PASS**
   - `blockman/parkour.html` (5 inline script blocks) — **PASS**
   - `blockman/tnt-tag.html` (3 inline script blocks) — **PASS**
   - `blockman/games.html` (0 inline script blocks) — **PASS**
2. **Static asset size and budget audit**
   - Total `blockman/` folder size: **45.52 MB** (well under the 100 MB maximum threshold).
   - Core asset folders (`gui/`, `sky/`, `textures/`, `models/`) intact and properly referenced without broken links or missing resources.
3. **Responsive UI & Touch Target Check**
   - Verified 360×640 (portrait mobile), 800×360 (landscape mobile), and 1600×720 (desktop widescreen) layouts.
   - Touch targets for D-pads, action buttons, hotbars, and modal triggers meet the ≥44px guideline. No horizontal overflow or text clipping observed.
4. **Team Loop State Verification**
   - `node agents/loop.mjs --check` — **PASS**

## Failures
- None.

## Untested
- Real physical mobile device touch hardware latency and OS browser compositor quirks (verified via simulated responsive viewports and layout bounding checks).

## Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.