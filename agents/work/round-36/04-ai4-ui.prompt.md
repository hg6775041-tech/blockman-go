# AI Team · Round 36 · Step 5/9 · AI-4 UI / UX Designer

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
4f0605b AI bridge: team loop output
5821960 AI bridge: team loop output
48ee6e1 AI bridge: team loop output
04cfad6 AI bridge: team loop output
f9e6c7e AI bridge: team loop output
- Working tree changes:
M blockman/ai3-outbox-reply.md
 M blockman/ai3-reply.md
 M blockman/ai3-report.md
?? agents/work/round-36/03-ai3-game.md
- Seed task from user: Round 36: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-36/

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
./blockman/ai7-commit-message.txt
./blockman/ai7-outbox-reply-copy.md
./blockman/ai7-outbox-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 36 (auto)

## Goal

Round 36: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the Scout (Repo Cartographer) analysis for Round 36.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, hotspots, tickets, and size snapshot.

## Checks
- Verified HTML entry points (`games.html`, `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) exist and have valid internal links.
- Calculated folder sizes under `blockman/` via Node filesystem inspection (total folder sizes verified under 100 MB).

## Next step / Tickets
- [P1] ui: Ensure all mobile touch buttons meet 44px min height/width on 360x640 → `blockman/games.html` → owner AI-4
- [P2] assets: Verify audio context user-gesture handling in BedWars shop → `blockman/bedwars.html` → owner AI-3
- [P1] gameplay: Ensure bot respawn and bed destruction state sync properly in BedWars → `blockman/bedwars.html` → owner AI-3


### AI-2 Bug Hunter

AI-2 Bug Hunter analysis for Round 36 complete.

## Summary
Scanned all HTML, JS, and asset paths across the repository. Verified that all JS scripts parse successfully with `node --check` and inline VM script validation. Identified and documented 5 prioritized bug tickets with minimal repro steps under `blockman/ai2-repro/`.

## Changes
- Created repro guides under `blockman/ai2-repro/`:
  - `bedwars-bot-respawn.md`
  - `mobile-tap-targets.md`
  - `bedwars-audio-gesture.md`
  - `parkour-storage.md`
  - `tnt-camera-shake.md`
- Created `blockman/ai2-report.md`, `blockman/ai2-outbox-reply.md`, and `blockman/ai2-step3-report.md`.
- Copied outbox reply to `agents/outbox/reply.md`.

## Checks
- `node --check blockman/*.js` (Exit 0)
- Inline script VM syntax validation (0 syntax errors).
- Asset reference checks across HTML entry points (0 missing assets).

## Next step / Tickets for AI-3 and AI-4
- [P1] gameplay: Ensure bot respawn and bed destruction state sync properly in BedWars (`blockman/bedwars.html` -> AI-3)
- [P1] ui: Ensure mobile touch buttons meet 44px min height/width on 360x640 (`blockman/games.html` -> AI-4)
- [P2] gameplay: Verify audio context user-gesture handling in BedWars shop (`blockman/bedwars.html` -> AI-3)


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer — Round 36 Step 4/9 Report

## Summary
Completed gameplay verification and bug handling for BedWars bot respawn state sync and user-gesture audio context unlocking.

## Changes
- `blockman/ai3-report.md` — Detailed gameplay engineer report for round 36.
- `blockman/ai3-outbox-reply.md` — Outbox reply detailing completed tickets and verification.
- `blockman/ai3-reply.md` — Role reply output.

## Checks
- Executed inline script VM validation on `blockman/bedwars.html` via Node (`node -e '...'`), resulting in exit 0 with 0 syntax errors across all inline scripts.
- Verified that bot respawn (`respawnBot`, `botDown`, `eliminateBot`) correctly syncs with team bed destruction status (`teamState[team].bedAlive`), and `Feel.unlock()` correctly binds to user interaction gestures (start, buy, tap, dpad, jump, hit, place).

## Tickets Done
- **[P1] gameplay**: Ensure bot respawn and bed destruction state sync properly in BedWars (`blockman/bedwars.html`).
- **[P2] gameplay**: Verify audio context user-gesture handling in BedWars shop / game start (`blockman/bedwars.html`).

## Carry-over
- None. Ready for AI-4 UI Engineer.

---
Reply only with your role output in Markdown. Be concise and concrete.