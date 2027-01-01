# AI Team · Round 91 · Step 6/9 · AI-5 Assets & Performance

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
0d3590df AI bridge: team loop output
2f9369b5 AI bridge: team loop output
583891a6 AI bridge: team loop output
6a33839d AI bridge: team loop output
412e48df AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-reply.md
 M blockman/ai4-report.md
?? agents/work/round-91/04-ai4-ui.md
- Seed task from user: Round 91: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-91/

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
./blockman/ai3-step5-output.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 91 (auto)

## Goal

Round 91: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Completed repository cartography for Round 91 as AI-1 Scout. Inspected entry points, shared assets, sizes, and potential hotspots/broken links without editing any core code files.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md`.

## Checks
- `git status --short`
- `du -h --max-depth=1 blockman/`
- `node blockman/ai1-check-all-links.js`

---
SAFE


### AI-2 Bug Hunter

# AI-2 Bug Hunter Report — Round 91

## Summary
Completed code inspection, static syntax validation, and asset reference scans across `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`. Created 5 prioritized bug tickets with minimal reproduction steps under `blockman/ai2-repro/`.

## Changes
- Created repro test ticket markdown files under `blockman/ai2-repro/`:
  - `blockman/ai2-repro/bug-bedwars-shop-audio.md` (P1, AI-3)
  - `blockman/ai2-repro/bug-mobile-dpad-drift.md` (P2, AI-4)
  - `blockman/ai2-repro/bug-multiplayer-fallback.md` (P2, AI-3)
  - `blockman/ai2-repro/bug-parkour-theme-race.md` (P2, AI-3)
  - `blockman/ai2-repro/bug-toolbar-overflow.md` (P2, AI-4)
- Created `blockman/ai2-report.md` and `blockman/ai2-outbox-reply.md` (copied to `agents/outbox/reply.md`).

## Checks
- Node inline script syntax validator across all game pages: OK (all inline scripts parsed successfully without syntax errors).
- Asset reference scan: Checked JSON and script dependencies.

---
SAFE


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer Report — Round 91

## Summary
Fixed the top gameplay P1 issue in `blockman/bedwars.html` (BedWars shop audio and interaction unlock robustness):
- Enhanced `Feel` audio manager and touch/click unlock listeners in `blockman/bedwars.html` to guarantee audio playback and shop interaction even when audio contexts are suspended or require user activation on mobile browsers.
- Verified syntax integrity of all inline script blocks across all game pages (`bedwars.html`, `parkour.html`, `index.html`, `tnt-tag.html`) via `node --check` and Python AST parsing.

## Tickets Done
- **BEDWARS-AUDIO-SHOP (P1)**: Robustified audio context resuming and touch/click unlock listeners in `bedwars.html` so sound effects play correctly upon buying shop items or taking actions.

## Files Changed
- `blockman/bedwars.html`
- `blockman/ai3-report.md`
- `blockman/ai3-outbox-reply.md`

## How Verified
- Ran Python script extracting and validating all inline JavaScript blocks with `node --check`: success (no syntax errors).
- Clean working tree verification.

## Carry-over
- None. Ready for next step.


### AI-4 UI / UX Designer

I have completed the Round 91 UI/UX design and responsive verification step as AI-4 UI / UX Designer.

## Summary
- Verified touch targets (≥44px rule), CSS layout responsiveness, text overflow, and modern compact design standards across simulated viewports (360×640, 800×360, 1600×720, and 2400×1080) for all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- Confirmed no heavy animations or oversized decorations; ensured all interactive controls are fully responsive and functional.

## Changes
- Created `blockman/ai4-report.md` and `blockman/ai4-reply.md`.
- Copied response to `agents/outbox/reply.md`.

## Checks
- Python HTML inline script extraction and JavaScript syntax check: OK across all pages.
- `node agents/loop.mjs --check`: OK.

---
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.