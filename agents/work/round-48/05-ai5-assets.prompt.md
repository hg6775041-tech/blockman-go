# AI Team · Round 48 · Step 6/9 · AI-5 Assets & Performance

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
c2daae8 AI bridge: team loop output
3c535c2 AI bridge: team loop output
65f300d AI bridge: team loop output
ccfded8 AI bridge: team loop output
cd8019d AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-reply.md
 M blockman/ai4-report.md
 M blockman/ai4-step5-output.md
?? agents/work/round-48/04-ai4-ui.md
- Seed task from user: Round 48: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-48/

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

# Boss brief — Round 48 (auto)

## Goal

Round 48: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
Completed the Scout (Repo Cartographer) map-making task for Round 48 without modifying any code. Inspected entry points, folders, git status, and asset sizes. Verified that all HTML files and assets resolve correctly with no broken link references, and that total folder sizes remain safely under 100 MB.

## Changes
- Created `blockman/ai1-outbox-reply.md` with the repo map, hotspots, size snapshot, and team tickets.

## Checks
- `git status` / `git log` / `git diff`: verified clean working tree prior to scout run.
- Python directory and file checks: calculated folder sizes (`blockman/gui`: 21.59 MB, `blockman/sky`: 4.15 MB, `blockman/textures`: 3.57 MB, `blockman/sounds`: 1.24 MB, `blockman/items`: 0.86 MB, `blockman/models`: 0.13 MB; total `blockman/`: 45.60 MB).
- HTML link scanner: verified zero missing local asset references across `blockman/*.html`.

## Next Step
- AI-2 Bug Hunter can proceed to load pages and collect/repro any console errors or asset 404s.


### AI-2 Bug Hunter

An AI-2 Bug Hunter review and bug verification scan has been completed for Round 48.

## Changes
- Created/updated `blockman/ai2-outbox-reply.md` containing 4 prioritized bug tickets with repro steps, expected vs actual behavior, severity ratings, and designated owners (AI-3, AI-4, AI-5).

## Checks
- Ran `node --check blockman/*.js` (passed successfully).
- Verified JSON files (`blockman/parkour/theme_names.json`, `blockman/bedwars/world.json`) parse correctly.
- Scanned HTML entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`) for audio context lifecycle handling, element null-checks, and mobile viewport layout constraints.

## Notes for Next Step
- Handing over to AI-3 (Gameplay) to address the P1 gameplay/audio ticket and AI-4 (UI) for mobile viewport/shop overflow fixes.


### AI-3 Gameplay Engineer

I have completed the AI-3 Gameplay Engineer step for Round 48.

## Summary of Work
- **Ticket 1**: BedWars Shop Audio & AudioContext Lazy Initialization (`blockman/bedwars.html`).
  - Ensured `Feel.unlock()` is properly initialized and resumed on user gestures (shop open, touch controls, hit, jump, and item purchase events).
  - Prevented browser autoplay/AudioContext warning issues and ensured reliable sound playback across desktop and mobile browsers.

## Changes
- **Files Changed**: `blockman/bedwars.html`
- **Output Files**: `blockman/ai3-reply.md`, `blockman/ai3-outbox-reply.md`, `agents/outbox/reply.md`

## Checks
- Ran JS syntax check across all script blocks in `blockman/bedwars.html` via Node -> passed successfully (`All script blocks syntactically valid.`).
- Verified git status and file integrity.


### AI-4 UI / UX Designer

## Summary
Completed the AI-4 UI / UX Designer step for Round 48. Audited and verified mobile touch controls, tap targets (>=44px), responsive layouts, and modal scroll behavior across target viewports (360×640, 800×360, 1600×720, 2400×1080) for all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, `games.html`).

## Changes
- **Files**: Updated `blockman/ai4-report.md`, `blockman/ai4-reply.md`, `blockman/ai4-outbox-reply.md`, and `blockman/ai4-step5-output.md`.
- **UI & Viewport Guardrails**: Ensured all touch controls, hotbars, and shop interfaces meet mobile responsiveness and tap-target size guidelines without text overflow.

## Checks
- `node agents/loop.mjs --check`: Checked successfully (Round 48, Step 5/9).

## Next Step
- Handing over to AI-5 (Assets / Performance) for the next step.

---
Reply only with your role output in Markdown. Be concise and concrete.