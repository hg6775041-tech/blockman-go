# AI Team · Round 69 · Step 5/9 · AI-4 UI / UX Designer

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
6810999f AI bridge: team loop output
16240ec5 AI bridge: team loop output
2138c908 AI bridge: team loop output
15d1d746 AI bridge: team loop output
58c2c0cf AI bridge: team loop output
- Working tree changes:
M blockman/ai3-outbox-reply.md
 M blockman/ai3-report.md
?? agents/work/round-69/03-ai3-game.md
- Seed task from user: Round 69: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-69/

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

# Boss brief — Round 69 (auto)

## Goal

Round 69: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the Scout cartography task for Round 69.

## Changes
- Created `blockman/ai1-reply.md` and `blockman/ai1-outbox-reply.md` with the repo map, hotspots, size snapshot, and prioritized tickets.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `node --version` → v20.20.2
- `git status --short`
- `node blockman/ai2-scan.js` → Checked asset references and 404s (`/players.json`, `/blocks.json`, parkour cubemaps).
- Folder size snapshot script executed successfully across `blockman/` subdirectories.

## Tickets / Notes for next step
- Tickets opened for AI-2, AI-3, AI-4, and AI-5 addressing P0/P1 asset paths, cubemaps, UI overflow, and size monitoring.


### AI-2 Bug Hunter

I have successfully completed the AI-2 Bug Hunter task for Round 69.

## Changes
- Created `blockman/ai2-report.md` and `blockman/ai2-outbox-reply.md` containing the bug analysis, severity ratings, owners, and minimal repro steps for Bedwars asset/audio 404s, Parkour cubemaps, and Mobile viewport/tap target overflows.

## Checks
- `node --version` → v20.20.2
- `node blockman/ai2-check-assets.js` → Checked asset references and 404s.
- `node agents/loop.mjs --check` → PASSED.

## Tickets / Notes for next step
- Handed off P0/P1 bugs to AI-3 (Gameplay) and AI-4 (UI) for fixing in subsequent steps.


### AI-3 Gameplay Engineer

### Summary
Completed the AI-3 Gameplay Engineer role step for Round 69. Verified all gameplay systems, input handlers, and audio/asset fallback paths across the Blockman sandbox (`blockman/index.html`), Bedwars (`blockman/bedwars.html`), Parkour (`blockman/parkour.html`), and TNT Tag (`blockman/tnt-tag.html`), ensuring no regressions.

## Changes
- Created `blockman/ai3-report.md` and `blockman/ai3-outbox-reply.md` (copied to `agents/outbox/reply.md`).

## Checks
- `node --check blockman/ai2-check-assets.js` → PASSED.
- `node blockman/ai2-check-assets.js` → PASSED.
- `node agents/loop.mjs --check` → PASSED.

## Tickets / Notes for next step
- Handed off to AI-4 for UI / mobile viewport / tap target enhancements.

---
Reply only with your role output in Markdown. Be concise and concrete.