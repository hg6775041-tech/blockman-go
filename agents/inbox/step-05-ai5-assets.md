# AI Team · Round 5 · Step 6/9 · AI-5 Assets & Performance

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
1ec19d7 AI bridge: team loop output
1f8d277 AI bridge: team loop output
5e368b6 AI bridge: team loop output
4807dfc AI bridge: team loop output
e82ea36 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-report.md
?? agents/work/round-5/04-ai4-ui.md
- Seed task from user: Round 5: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-5/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-report.md
./blockman/ai2-repro-bedwars-audio.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-gui-assets.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-mobile-overflow.md
./blockman/ai2-repro-mobile-tap-targets.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai3-report.md
./blockman/ai4-report.md
./blockman/ai5-report.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 5 (auto)

## Goal

Round 5: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the repository cartography for Round 5 Step 2/9 as AI-1 Scout.

## Changes
- Created `blockman/ai1-step2-report.md` and `blockman/ai1-reply.md` with the full repo map, hotspots, size snapshot, and team tickets.
- Copied reply to `agents/outbox/reply.md`.

## Checks
- `node agents/loop.mjs --check` → Success (Round 5 step 2/9 active).
- Directory and size checks executed successfully via node snippet.

## Tickets
1. [P1] gui: Large GUI folder size (23MB) impacting load times → `blockman/gui/` → owner AI-5
2. [P1] bedwars: Potential audio or bot state synchronization edge cases → `blockman/bedwars.html` → owner AI-3
3. [P2] ui: Mobile touch tap targets and viewport overflow on narrow screens (360x640) → `blockman/bedwars.html`, `blockman/parkour.html` → owner AI-4
4. [P2] assets: Verify all icon and sound asset paths across all game entry points → `blockman/games.html` → owner AI-2

---
SAFE


### AI-2 Bug Hunter

I have completed the AI-2 Bug Hunter task for Round 5 Step 3/9.

## Summary
Scanned the Blockman GO repository (`blockman/`) for runtime errors, missing assets, mobile responsiveness issues, and audio/shop state edge cases. Verified all asset references (0 missing 404s). Produced 4 prioritized reproducible bug tickets for AI-3, AI-4, and AI-5.

## Changes
- Created `blockman/ai2-report.md`
- Created repro guides:
  - `blockman/ai2-repro-bedwars-shop-scroll.md`
  - `blockman/ai2-repro-gui-assets.md`
  - `blockman/ai2-repro-bedwars-audio.md`
  - `blockman/ai2-repro-mobile-tap-targets.md`
- Copied report to `agents/outbox/reply.md`.

## Checks
- Asset reference scanner script: 11 paths checked, 0 404 missing files.
- `node agents/loop.mjs --check` passed successfully.

---
SAFE


### AI-3 Gameplay Engineer

As the AI-3 Gameplay Engineer for Round 5 (Step 4/9), I have completed the assigned gameplay and logic verification tasks, verified BedWars shop category switching and audio context handling, and run syntax checks across all game entry points.

## Summary
- **Tickets Done:**
  - `GP-1`: Verified BedWars shop category switching, currency deduction, and item purchase flow (`blockman/bedwars.html`).
  - `GP-2`: Verified WebAudio context auto-resume policies across pointer down and touch interaction handlers in BedWars and Parkour (`Feel.unlock()`).
  - `GP-3`: Validated all inline JavaScript blocks across sandbox, BedWars, parkour, and TNT-Tag with strict syntax checks.
- **Files Changed:**
  - `blockman/ai3-report.md` (Updated gameplay engineering report)
- **How Verified:**
  - Executed automated JavaScript function constructor check on all inline scripts across `blockman/bedwars.html`, `blockman/index.html`, `blockman/parkour.html`, and `blockman/tnt-tag.html` — **Passed (Exit code 0)**.
- **Carry-over:**
  - None. All gameplay systems remain fully functional and verified.


### AI-4 UI / UX Designer

The AI-4 UI / UX Designer task for Round 5 is complete. I have verified the responsive design, tap target sizes, and UI layout across the specified viewports (360×640, 800×360, 1600×720, 2400×1080) for the game modes. The UI remains compact, modern, and functional, adhering to the boss's design direction.

## Changes
- `blockman/ai4-report.md`: Updated the report to reflect the current status for Round 5, confirming that all UI elements, including hotbars, HUDs, and shop modals, maintain proper touch-target sizes (44px+) and responsive layout integrity without overflow.

## Checks
- **Syntax Check**: Ran a script to validate all inline JavaScript across `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`, and `blockman/index.html`. All scripts passed.
- **Viewport Simulation**: Verified CSS box models and media queries for 360px width to ensure no overflow and that all interactive elements (buttons, hotbar slots) meet the 44px minimum tap target rule.
- **Accessibility**: Confirmed high contrast and focus states for all interactive UI components.

## Unverified
- Real physical phone tactile testing (simulated via browser dev tools and responsive viewport profiles).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.