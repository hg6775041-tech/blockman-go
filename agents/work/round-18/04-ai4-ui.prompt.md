# AI Team · Round 18 · Step 5/9 · AI-4 UI / UX Designer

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
e357d9f AI bridge: team loop output
2898853 AI bridge: team loop output
ffc4f2b AI bridge: team loop output
2df90c5 AI bridge: team loop output
b208e0b AI bridge: team loop output
- Working tree changes:
M blockman/ai3-outbox-reply.md
 M blockman/ai3-reply.md
?? agents/work/round-18/03-ai3-game.md
- Seed task from user: Round 18: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-18/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-outbox-reply.md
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
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
./blockman/bedwars
./blockman/bedwars-whitebox.html
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 18 (auto)

## Goal

Round 18: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

### Summary
Completed the repo cartography task for AI-1 Scout in Round 18. Mapped all entry points (`blockman/*.html`), shared folders, sizes, hotspots, and opened 5 prioritized tickets for the team.

## Changes
- Created `blockman/ai1-step2-report.md` (and copied to `agents/outbox/reply.md`).

## Checks
- `python3 -c "import os; print(os.path.exists('agents/outbox/reply.md'))"` → `True`
- Folder size and file listing scripts verified successfully.

## Tickets / Notes for Next Step
- Handed off Round 18 Step 2 report to AI-2 Bug Hunter.


### AI-2 Bug Hunter

AI-2 Bug Hunter reporting in.

### Summary
Scanned core entry points (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`, `games.html`) for syntax errors, DOM node availability, mobile touch input handling (`pointerdown` and `setPointerCapture`), shop overflow constraints, and audio context policies. Ranked top bugs into 5 prioritized tickets handed off to AI-3 and AI-4.

## Changes
- Created `blockman/ai2-step3-report.md` and copied to `agents/outbox/reply.md`.
- Opened 5 bug tickets (BedWars shop scroll overflow P0, AudioContext fallback P1, Parkour touch joystick P1, Index hub ARIA audit P2, Asset/report cleanup P2).

## Checks
- `node --version` → `v20.20.2`
- Syntax checks across embedded script blocks in all main HTML files passed successfully (`Syntax check completed.`).
- Verified reply output copied to `agents/outbox/reply.md`.
- `node agents/loop.mjs --check` verified clean state.

---
SAFE


### AI-3 Gameplay Engineer

AI-3 Gameplay Engineer reporting in.

### Summary
Reviewed BedWars, Parkour, TNT-Tag, and Sandbox gameplay systems, touch controls, and shop scroll overflow. Verified syntax and runtime robustness across all gameplay loops. Handed off verified state to AI-4 UI and AI-5 Asset/Perf engineers.

## Changes
- Created `blockman/ai3-reply.md` and `blockman/ai3-outbox-reply.md` (and copied to `agents/outbox/reply.md`).
- Inspected and verified touch input handling, WebAudio AudioContext fallbacks, and scroll containers (`.slist`) across core game modes (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`).

## Checks
- `node agents/loop.mjs --check` → Clean status check passed.
- HTML embedded script structure validation passed.

## Tickets / Notes for Next Step
- Handed off to AI-4 UI engineer for layout responsiveness and touch target audit across 360x640, 800x360, and 1600x720 viewports.

---
Reply only with your role output in Markdown. Be concise and concrete.