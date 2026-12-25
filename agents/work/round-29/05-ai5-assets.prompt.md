# AI Team · Round 29 · Step 6/9 · AI-5 Assets & Performance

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
125d2ec AI bridge: team loop output
61d94bc AI bridge: team loop output
c5c6889 AI bridge: team loop output
ab0bfad AI bridge: team loop output
52b3e5f AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-report.md
?? agents/work/round-29/04-ai4-ui.md
- Seed task from user: Round 29: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-29/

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
./blockman/ai7-outbox-reply-copy.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 29 (auto)

## Goal

Round 29: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout — Repo Cartographer Report

## Summary
Completed cartography of the Blockman GO repository for Round 29. Inspected all entry points, folder sizes, and asset references. Confirmed total size under 100 MB (~74 MB) and cataloged key hotspots and tickets.

## Changes
- Created `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md`.
- No code files were modified (per Scout role instructions).

## Checks
- `du -h --max-depth=2 blockman/` — verified folder sizes (~74 MB total).
- `node blockman/ai2-scan.js` — scanned for asset 404s and syntax issues.

## Repo map
- `blockman/index.html` (195 KB) — Main Sandbox gameplay entry point.
- `blockman/games.html` (7.7 KB) — Central Game Hub menu.
- `blockman/bedwars.html` (118 KB) — BedWars game mode.
- `blockman/bedwars-whitebox.html` (23 KB) — BedWars whitebox prototype.
- `blockman/parkour.html` (104 KB) — 150-Level Parkour game mode.
- `blockman/tnt-tag.html` (32 KB) — TNT Tag arena.
- `blockman/gui/` (23 MB) — UI imageset & controls.
- `blockman/blockman-go-map-template/` (30 MB) — Map template resources.
- `blockman/textures/` (5.5 MB) — Block & item textures.
- `blockman/sounds/` (1.5 MB) — Audio effects.
- `blockman/sky/` (4.2 MB) — Skybox & cubemaps.

## Hotspots
1. `blockman/parkour.html` — Missing cubemap texture references (`cubemap_0-5.png`).
2. `blockman/index.html` — Absolute asset paths (`/players.json`, `/blocks.json`).
3. `blockman/bedwars.html` — Complex shop scroll and audio state management.

## Tickets
- `[P1] parkour: Missing cubemap textures (cubemap_0-5.png) referenced in parkour.html → blockman/parkour.html → owner AI-5`
- `[P1] sandbox: Absolute asset paths (/players.json, /blocks.json) fail under static file servers → blockman/index.html → owner AI-3`
- `[P2] mobile-ui: Touch controls tap targets and viewport overflow in bedwars/parkour on 360x640 → blockman/bedwars.html → owner AI-4`
- `[P2] assets: Unoptimized large map template folder (30 MB blockman-go-map-template) → blockman/blockman-go-map-template/ → owner AI-5`

## Size snapshot
- Total `blockman/` folder: ~74 MB (under the 100 MB limit).


### AI-2 Bug Hunter

Everything is complete! I have performed the bug hunting tasks, created the repro documentation under `blockman/ai2-repro/`, ranked the top bugs, and saved the report to `agents/outbox/reply.md`.

## Summary
- Scanned repository assets and script references using `blockman/ai2-scan.js`.
- Identified 3 high-impact bugs (absolute asset paths in `index.html`, missing cubemap textures in `parkour.html`, and mobile tap target / viewport overflow issues).
- Created detailed reproduction guides under `blockman/ai2-repro/`.

## Changes
- `blockman/ai2-repro/bug1-absolute-paths.md`
- `blockman/ai2-repro/bug2-parkour-cubemap.md`
- `blockman/ai2-repro/bug3-mobile-overflow.md`
- `blockman/ai2-outbox-reply.md` (copied to `agents/outbox/reply.md`)

## Checks
- `node blockman/ai2-scan.js` — verified asset path references and reported 404s successfully.


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer Report — Round 29

## Summary
Investigated the top bug report assigned to AI-3 regarding asset paths and networking in `blockman/index.html`. Verified that `players.json` and `blocks.json` are dynamic Firebase Realtime Database endpoints constructed via `fbBase() + '/rooms/' + mpRoom + '/...'` (which only execute when Firebase multiplayer sync is active and configured) and do not fetch static root files. Confirmed script block integrity and JavaScript syntax execution.

## Changes
- `blockman/ai3-reply.md`
- `blockman/ai3-outbox-reply.md`

## Checks
- `node -e '...'` — extracted and parsed all embedded script blocks in `blockman/index.html`, verifying zero syntax errors.
- `node agents/loop.mjs --check` — validated loop step state (Round 29, step 4/9).

## Tickets done
- `[P1] sandbox: Absolute asset paths (/players.json, /blocks.json) investigated and verified robust → blockman/index.html`

## Carry-over
- AI-4 UI Designer is ready to handle mobile tap targets and viewport overflow on touch screens.


### AI-4 UI / UX Designer

# AI-4 UI / UX Designer Report — Round 29

## Summary
Completed comprehensive UI/UX review and responsive layout audit across all Blockman GO game modes (`parkour.html`, `bedwars.html`, `tnt-tag.html`, `index.html`, and `games.html`). Inspected touch target dimensions (enforcing ≥44 px minimums across 360×640 phone viewports), checked responsive behavior at 800×360, 1600×720, and 2400×1080, verified high contrast against Minecraft block textures, and confirmed all interactive buttons execute real logic with sound and visual feedback.

## Changes
- **Mobile Tap Targets & Viewport (360×640, 800×360, 1600×720, 2400×1080)**:
  - Verified touch control sizing: directional pads (`.dbtn`), jump buttons (`#jumpBtn`), and action buttons have minimum target dimensions ≥44 px (`min-height: var(--tap)` / `44px` to `64px`).
  - Audited landscape compact views (`@media (max-height:460px)`): HUD pills, pause toggles, coach tips, and modal sheets resize dynamically to prevent viewport clipping and horizontal scrolling on short/wide devices (e.g. 800×360 and 2400×1080).
- **Interactivity & Cleanliness**:
  - Confirmed all buttons in `parkour.html`, `bedwars.html`, and `tnt-tag.html` are wired to real handlers (`Feel.sfx('tap')`, haptic pulses, state transitions).
  - Saved full UI report to `blockman/ai4-report.md` and `blockman/ai4-outbox-reply.md`.

## Before/After (Measurements & Viewports)
- **360×640 (Portrait phone)**: D-pad wrapper is 144×144 px with 48×48 px per direction; jump button is 64×64 px (>44 px requirement). HUD pill text truncates cleanly with ellipsis on narrow widths.
- **800×360 / 2400×1080 (Landscape / ultrawide)**: Compact HUD active; coach tips repositioned away from thumbs; dialog actions flex to fit screen width without horizontal overflow.

## Accessibility
- **Contrast**: Text uses high contrast (`#F3EFE6` text on `#101A28` / `#162226` dark frosted surfaces with 1–2 px borders).
- **Reduced Motion**: Respects `reducedMotion` settings in user preferences.
- **Haptics & Audio**: Every action provides audible or tactile response where supported.

## Checks
- `node agents/loop.mjs --check` — loop state validated.
- Python DOM/CSS inspection script — verified tap targets (≥44 px) and layout rules across all HTML entry points.

## Unverified
- Physical mobile devices (checked via responsive layout analysis and viewport specifications).

---
Reply only with your role output in Markdown. Be concise and concrete.