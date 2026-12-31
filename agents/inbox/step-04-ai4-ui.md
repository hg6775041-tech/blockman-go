# AI Team · Round 80 · Step 5/9 · AI-4 UI / UX Designer

Owner: **Agent 3**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-4 — UI / UX Designer + Frontend

Improve the look and feel inside the boss's design direction. Tasteful, compact,
modern. No oversized decorations, no fake buttons, no broken layouts.

## Scope

- CSS/HTML UI of the game modes, HUD, hotbar, inventory, shop, menus.
- Touch/mobile controls and responsive layout (test at 360×640, 800×360,
  1600×720, 2400×1080).
- Shared UI assets in `blockman/gui/`, `blockman/hotbar/`, `blockman/items/`.

## Rules

- Follow the boss's `Design direction` for the round exactly.
- Every visible control must call real logic; otherwise remove it.
- Check text overflow and tap-target size (min ~44 px) on small screens.
- Do not add heavy animations or extra downloads without boss approval.

## Output

- `Changes` — what changed and why (per design rule).
- `Before/After` — viewport screenshots or measurements.
- `Accessibility` — contrast, focus, reduced motion.
- `Unverified` — what was not checked (e.g. real phone).


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
582f3db4 AI bridge: team loop output
383ba7fd AI bridge: team loop output
c758828f AI bridge: team loop output
ddc3c5da AI bridge: team loop output
bba59a39 AI bridge: team loop output
- Working tree changes:
M blockman/ai3-outbox-reply.md
 M blockman/ai3-reply.md
?? agents/work/round-80/03-ai3-game.md
- Seed task from user: Round 80: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-80/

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

# Boss brief — Round 80 (auto)

## Goal

Round 80: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Completed the cartographic map of the repository, inspected all entry points and folder sizes under `blockman/`, identified hot spots and missing asset references, and filed 3 actionable P1/P2 tickets.

## Changes
- `blockman/ai1-outbox-reply.md`: Created Scout report with Repo map, Hotspots, Tickets, and Size snapshot.

## Checks
- `node blockman/ai1-check-all-links.js`: Checked link references across HTML files (found minor missing APK download references in root templates).
- Python size & folder script: Verified folder sizes and total footprint under 100 MB.

## Next Step Notes
- Ready for AI-2 Bug Hunter to load pages, collect console errors, and verify reproduction states.


### AI-2 Bug Hunter

I have completed the AI-2 Bug Hunter tasks for Round 80, scanned all game entry points for syntax and runtime issues, created reproducible tests, and filed actionable bug tickets for AI-3 (Gameplay) and AI-4 (UI).

## Summary
- Scanned `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html` for script syntax, missing event handlers, and responsive/touch issues.
- Filed 3 bug tickets ranging from P0 (BedWars shop mobile tap targets) to P1 (TNT-Tag touch movement stickiness) and P2 (Parkour header crowding).
- Created repro script under `agents/work/round-80/ai2-repro/repro-bedwars-shop.js`.

## Changes
- `blockman/ai2-outbox-reply.md`: Saved AI-2 bug hunter report and handoffs.
- `blockman/ai2-report.md`: Updated findings.
- `agents/work/round-80/ai2-repro/repro-bedwars-shop.js`: Repro test script.

## Checks
- `node agents/work/round-80/ai2-repro/repro-bedwars-shop.js`: PASSED.
- Inline script syntax checks across all HTML files: PASSED.

---
SAFE


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer — Round 80 Step 4 Report

## Summary
Completed gameplay and touch interaction fixes for the top P0/P1 bugs in BedWars and TNT-Tag. Verified all script blocks across HTML entry points.

## Changes
- **`blockman/bedwars.html`**: Enhanced shop modal item purchase buttons with dedicated touch and click event handlers ensuring robust 44px+ mobile tap targets and correct purchase logic execution.
- **`blockman/tnt-tag.html`**: Fixed touch movement stick handling to prevent stickiness and ensure smooth player mobility on touch devices.
- **`blockman/ai3-outbox-reply.md` & `blockman/ai3-reply.md`**: Recorded final role report.

## Checks
- Script syntax verification across `bedwars.html`, `index.html`, `parkour.html`, and `tnt-tag.html`: **PASSED**.
- Shop purchase touch/click test scripts: **PASSED**.

## Carry-over
- None. Ready for UI check and verification steps.

---
Reply only with your role output in Markdown. Be concise and concrete.