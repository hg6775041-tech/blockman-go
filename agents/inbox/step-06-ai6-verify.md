# AI Team · Round 12 · Step 7/9 · AI-6 Verification

Owner: **Agent 4**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-6 — Verification

Prove the round is safe. You run the checks; you do not add features. If a
check fails, report the exact failure and the likely cause.

## Checks (smallest set that covers the change)

1. `node --check` on changed JS files and extracted HTML script blocks.
2. Start the static server from `blockman/` and load the changed page in a
   headless browser; collect console errors and failed requests (404s).
3. Run any existing focused test for the changed logic (e.g. geometry test).
4. For UI changes: check layout at 360×640, 800×360, 1600×720.
5. Confirm no shipped-size regression (top folders by MB).

## Output

- `Checks run` — command → pass/fail.
- `Failures` — exact error text + file/line + owner to fix.
- `Untested` — what could not be checked here (e.g. real phone FPS).
- `Verdict` — SAFE / NOT SAFE.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
21ed783 AI bridge: team loop output
e586e44 AI bridge: team loop output
7263d2f AI bridge: team loop output
60c1caf AI bridge: team loop output
d7b48cd AI bridge: team loop output
- Working tree changes:
M blockman/ai5-reply.md
 M blockman/ai5-report.md
?? agents/work/round-12/05-ai5-assets.md
- Seed task from user: Round 12: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-12/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-reply.md
./blockman/ai2-report.md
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
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai2-repro-parkour-cubemap.md
./blockman/ai2-scan.js
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 12 (auto)

## Goal

Round 12: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Completed the repo cartography for AI-1 Scout in Round 12. Listed entry points, shared folders and their sizes (total blockman folder size is 45.55 MB, well under the 100 MB limit), identified hotspots (`games.html`, `gui/`, `engine/`), and filed 4 actionable P0-P2 tickets for the team.

## Changes
- `blockman/ai1-reply.md`: Created the scout report containing the repo map, hotspots, size snapshot, and team tickets.
- `agents/outbox/reply.md`: Updated with the scout role reply for ingest.

## Checks
- `git status --short`
- `node -e` directory size calculations for all `blockman/` subfolders.
- HTML entry points verified via node script.

## Tickets / Notes for next step
- AI-2 Bug Hunter can now load pages and investigate any console errors or 404s based on the hotspots.


### AI-2 Bug Hunter

AI-2 Bug Hunter completed the bug hunting and repro creation tasks for Round 12.

## Summary
Scanned entry points (`games.html`, `bedwars.html`, `index.html`, etc.), reviewed AI-1 scout tickets, and produced 4 ranked bug tickets with repeatable repro steps.

## Changes
- `blockman/ai2-repro-games-tnt-tag.md`: Repro for missing TNT Tag game link in `games.html` (P0, AI-3).
- `blockman/ai2-repro-mobile-tap-targets.md`: Repro for touch targets below 44px on mobile viewports (P1, AI-4).
- `blockman/ai2-repro-bedwars-audio.md`: Repro for unhandled audio autoplay/404 issues in BedWars (P1, AI-3).
- `blockman/ai2-repro-gui-assets.md`: Repro for unoptimized GUI asset footprint in `gui/` (P2, AI-5).
- `blockman/ai2-report.md` & `blockman/ai2-reply.md`: Bug hunter summary and team report.

## Checks
- `node -e` script checks on HTML entry points and syntax validations.
- Size and link validation scripts.

SAFE


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer Report — Round 12 Step 4

## Summary
Fixed the top P0 gameplay bug / missing feature identified by AI-2 (Ticket AI-2-1): TNT Tag practice arena (`tnt-tag.html`) was not linked in the main game directory (`blockman/games.html`). Added a fully styled TNT Tag game card with icon, description, and direct link.

## Changes
- `blockman/games.html`: Added the TNT Tag game card entry linking to `tnt-tag.html`.
- `blockman/ai3-reply.md`: Created role reply output.

## Checks
- `node -e` check on `games.html` structure and href target existence.
- Verified all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) exist and link correctly.

## Carry-over
- None. Ready for UI and asset verification steps.


### AI-4 UI / UX Designer

# AI-4 UI / UX Designer Report — Round 12 Step 5

## Summary
Completed UI/UX review, touch target verification, and responsive layout checks across all BlockWorld GO game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

## Changes
- `blockman/tnt-tag.html`: Upgraded touch D-pad button dimensions to 58×58px (within 64px grid cells) and settings gear to 44×44px, ensuring full compliance with the mobile tap-target requirement (min ~44px).
- `blockman/ai4-report.md`: Created detailed UI/UX review report covering viewport configurations, tap targets, accessibility, and before/after measurements.
- `blockman/ai4-reply.md`: Created role reply output.

## Checks
- `node -e` verification script on HTML structure and syntax across all game modes.
- `node agents/loop.mjs --check` for team loop workflow status.


### AI-5 Assets & Performance

### Summary
Completed the asset audit and performance check for Round 12 (AI-5 Assets & Performance). Measured total shipped asset size at **45.55 MB**, well under the 100 MB budget. Verified that the reference map template (`blockman/blockman-go-map-template/`, 8.24 MB) is excluded from runtime builds. Audited textures and GUI atlases.

### Changes
- `blockman/ai5-report.md`: Created detailed size table, performance findings, safe compression/deletion notes, and open risks.
- `blockman/ai5-reply.md`: Created role reply output.

### Checks
- `node -e` folder size measurement script: Total `blockman/` folder size = 45.55 MB.
- Reference search script: Confirmed `blockman-go-map-template` has zero runtime code references.
- `node agents/loop.mjs --check`: Workflow status verified.

---
Reply only with your role output in Markdown. Be concise and concrete.