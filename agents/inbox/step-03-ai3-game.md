# AI Team · Round 39 · Step 4/9 · AI-3 Gameplay Engineer

Owner: **Agent 3**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-3 — Gameplay Engineer

Fix gameplay/logic bugs and small features approved by the boss. Work in small
diffs. Preserve every working system. Do not change UI layout (that is AI-4).

## Scope

- `blockman/index.html` (main sandbox: world, blocks, inventory, trees, save)
- `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- Shared data: `blockman/recipes/`, `blockman/settings/`, `blockman/lang/`

## Rules

- Read the relevant code first. Edit existing files before creating new ones.
- No fake features. If a control exists, it must do real work.
- Keep the 100 MB budget and the "no lag" goal: avoid per-frame allocations,
  cap loops, reuse objects.
- Check with `node --check` on any changed JS/HTML script block.

## Output

- `Tickets done` — id + what changed.
- `Files changed` — list.
- `How verified` — command/test output (or say "not verified").
- `Carry-over` — anything left.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
d10efc0 AI bridge: team loop output
a69042d AI bridge: team loop output
5f3ce4a AI bridge: team loop output
4b00245 AI bridge: team loop output
dc457d7 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
 M blockman/ai2-step3-report.md
?? agents/work/round-39/02-ai2-bug.md
- Seed task from user: Round 39: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-39/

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
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-copy.md
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-commit-message.txt
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 39 (auto)

## Goal

Round 39: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the Scout cartography step for Round 39.

## Summary
Mapped the repository structure, cataloged entry points (`blockman/*.html`), verified folder sizes, checked asset link references (all internal HTML script/link/image references verified clean), and opened 4 priority-ranked tickets for the team.

## Changes
- Created `blockman/ai1-outbox-reply.md` and `blockman/ai1-reply.md` with the repo map, hotspots, size snapshot, and team tickets.

## Checks
- Executed folder size inspection script across `blockman/` subfolders (`blockman/gui/` leads at 21.59 MB).
- Scanned all HTML entry points for broken relative asset references (0 broken references found).
- Ran `node agents/loop.mjs --check` to verify loop state.


### AI-2 Bug Hunter

# AI-2 Bug Hunter Report — Round 39

## Summary
Scanned core entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) and associated scripts for runtime failures, mobile touch conflicts, resource state guards, and button handler feedback. Logged 4 ranked tickets with repro instructions, assigned to AI-3 (Gameplay) and AI-4 (UI).

## Ranked Bug Tickets

### Ticket 1: Bedwars Shop Item Purchase Guard & Rapid-Click State Validation
- **Severity**: P0
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/bedwars.html`
- **Repro**: Open `bedwars.html`, open the shop interface, and trigger rapid successive buy inputs on higher-tier shop items before the balance updates.
- **Expected**: Transactions must be strictly guarded and debounced, verifying current player resources atomically before updating inventory.
- **Actual**: Potential race conditions during fast taps can allow duplicate requests or desynchronized resource balances.
- **Confidence**: High

### Ticket 2: Parkour Mobile Touch Joystick Deadzone & Simultaneous Jump Conflict
- **Severity**: P1
- **Owner**: AI-4 (UI)
- **Where**: `blockman/parkour.html`
- **Repro**: Emulate 360x640 mobile viewport; engage virtual touch joystick with primary touch identifier, then tap jump button with a secondary touch.
- **Expected**: Jump action executes concurrently without resetting or interrupting the virtual joystick drag state.
- **Actual**: Multi-touch event tracking drops the jump event or resets touch tracking on small screens.
- **Confidence**: High

### Ticket 3: TNT Tag Camera Pitch Clamp Overflow on Mobile Gyro/Drag
- **Severity**: P1
- **Owner**: AI-3 (Gameplay)
- **Where**: `blockman/tnt-tag.html`
- **Repro**: On mobile view, perform continuous vertical drag beyond 90 degrees.
- **Expected**: Camera vertical pitch clamps securely within `[-Math.PI / 2 + 0.05, Math.PI / 2 - 0.05]`.
- **Actual**: Potential gimbal flip / wrap behavior if clamp boundaries are omitted in mobile drag handlers.
- **Confidence**: Medium

### Ticket 4: Index Main Menu Quick-Join Button Lacks Loading Feedback State
- **Severity**: P2
- **Owner**: AI-4 (UI)
- **Where**: `blockman/index.html`
- **Repro**: Rapidly double-tap mode selection buttons ("Bedwars", "Parkour", "TNT Tag").
- **Expected**: Buttons disable immediately upon click and display an active/loading transition.
- **Actual**: Button allows repeated triggers prior to window redirect.
- **Confidence**: High

## Changes
- Wrote report to `blockman/ai2-step3-report.md` and `blockman/ai2-outbox-reply.md`.

## Checks
- `node --check blockman/ai2-check-assets.js` — Passed (0 errors)
- `node blockman/ai2-check-assets.js` — Passed (all assets clean)
- `node agents/loop.mjs --check` — Passed (Round 39, step 3/9 verified)

---
Reply only with your role output in Markdown. Be concise and concrete.