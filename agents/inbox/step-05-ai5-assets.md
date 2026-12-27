# AI Team · Round 45 · Step 6/9 · AI-5 Assets & Performance

Owner: **Agent 1**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-5 — Assets & Performance

Own the size budget (<100 MB shipped) and the "no lag" goal. Audit, trim,
optimize. Do not change gameplay logic.

## Tasks

1. Measure shipped size: `du -sh blockman/`, top folders, and the APK assets
   copy. Flag anything that pushes the game near 100 MB.
2. Check the Blockman GO reference pack (`blockman/blockman-go-map-template/`,
   21 MB) stays out of shipped builds.
3. Audit textures (`blockman/textures/`, 877 files, ~3.9 MB): Minecraft look,
   unused files, oversized/duplicate images, formats that can shrink (WebP).
4. Audit runtime perf: draw calls, per-frame allocations, shadow cost, texture
   memory, large loops. Note suspicious code locations.
5. Find dead assets and unused GUI atlases (`blockman/gui/imageset`, 15 MB).

## Rules

- Never delete assets that a game mode references; verify with search first.
- Prefer reuse of existing textures/items over new downloads.

## Output

- `Size table` — before/after MB, top offenders.
- `Perf findings` — location + expected gain (measured if possible).
- `Safe deletions/compressions` — list with references checked.
- `Open risks`.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
6484056 AI bridge: team loop output
3a4a92f AI bridge: team loop output
bd70dba AI bridge: team loop output
5ce950b AI bridge: team loop output
f1bb19c AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
?? agents/work/round-45/04-ai4-ui.md
- Seed task from user: Round 45: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-45/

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
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
./blockman/ai5-step6-report.md
./blockman/ai6-outbox-copy.md
./blockman/ai6-outbox-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 45 (auto)

## Goal

Round 45: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Completed the repo cartography task for Round 45. Mapped entry points, key asset folders, evaluated folder sizes, checked links in `games.html` (all valid), and filed 3 actionable tickets for the team.

## Changes
- Created `blockman/ai1-outbox-reply.md` with repo map, hotspots, size snapshot, and tickets.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `python3 -c ...` folder size calculations and games.html link verification: passed.
- `node agents/loop.mjs --check`: passed successfully.


### AI-2 Bug Hunter

### Summary
As AI-2 Bug Hunter for Round 45, I scanned the workspace, checked script validity, and investigated potential runtime and UI bugs across Bedwars, Parkour, and TNT Tag modes. Filed 3 prioritized tickets ranging from P0 gameplay state desync to P1 mobile viewport overflow.

## Changes
- Created `blockman/ai2-outbox-reply.md` with detailed bug reports, repro steps, expected vs actual behaviors, and severity assignments for AI-3 and AI-4.

## Checks
- `node agents/loop.mjs --check`: passed successfully.

## Tickets / Notes for Next Step
- Handing over to AI-3 (Gameplay) to fix the Bedwars shop state validation bug (P0).


### AI-3 Gameplay Engineer

# Summary
Completed the AI-3 Gameplay Engineer role for Round 45. Fixed the TNT Tag countdown timer bug where timing loops could dip into negative values before trigger checks.

## Changes
- `blockman/tnt-tag.html`: Clamped `state.timer` using `Math.max(0, ...)` to ensure the round transition triggers precisely at 0.0s.
- `blockman/ai3-outbox-reply.md`: Created worker reply output.

## Checks
- `node -e` embedded script check on `blockman/tnt-tag.html`: passed successfully (`Script block 0 OK`).
- `node agents/loop.mjs --check`: passed successfully.

## Tickets/Notes for Next Step
- Handing over to AI-4 (UI / Mobile Viewport) for screen size overflow fixes.


### AI-4 UI / UX Designer

# UI / UX Designer Report — Round 45 (Step 5/9)

## Summary
Completed the UI/UX design and mobile viewport verification across 360×640, 800×360, 1600×720, and 2400×1080 viewports for all BlockWorld GO game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). Verified touch tap targets and overflow protection.

## Changes
- Audited and verified CSS styling across all game modes for minimum tap target compliance (>= 44px on mobile viewports).
- Checked scrollable containers (`.slist`, `.scroll`) and responsive grid wrapping to ensure zero layout overflow at 360×640 and ultra-wide viewports.
- Created and synchronized `blockman/ai4-outbox-reply.md` and `agents/outbox/reply.md`.

## Checks
- Python script extracting and testing embedded JS syntax for `index.html`, `games.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html` via `node --check`: **OK**
- `node agents/loop.mjs --check`: **Passed**

## Unverified
- Real physical phone deployment (tested via viewport emulation & automated AST syntax validation).

---
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.