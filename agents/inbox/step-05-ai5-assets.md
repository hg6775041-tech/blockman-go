# AI Team · Round 10 · Step 6/9 · AI-5 Assets & Performance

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
3b7ef23 AI bridge: team loop output
e4b2e52 AI bridge: team loop output
d67bb7e AI bridge: team loop output
20769fa AI bridge: team loop output
9066060 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-report.md
?? agents/work/round-10/04-ai4-ui.md
?? blockman/ai4-reply.md
- Seed task from user: Round 10: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-10/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-report.md
./blockman/ai2-repro-bedwars-asset.js
./blockman/ai2-repro-bedwars-audio-shop.md
./blockman/ai2-repro-bedwars-audio.md
./blockman/ai2-repro-bedwars-shop-scroll.md
./blockman/ai2-repro-bedwars-shop.md
./blockman/ai2-repro-bedwars-sounds.md
./blockman/ai2-repro-dpad-stick.md
./blockman/ai2-repro-gui-assets.md
./blockman/ai2-repro-missing-apk.md
./blockman/ai2-repro-missing-assets.md
./blockman/ai2-repro-mobile-overflow.md
./blockman/ai2-repro-mobile-tap-targets.md
./blockman/ai2-repro-orphaned-docs.md
./blockman/ai2-scan.js
./blockman/ai3-report.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai5-report.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-outbox-reply.md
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 10 (auto)

## Goal

Round 10: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# AI-1 Scout Report — Round 10 Repo Cartographer

## Repo map
- `blockman/index.html` — Main landing / hub / room browser entry point.
- `blockman/games.html` — Game mode selection menu (BedWars, Parkour, TNT Tag, etc.).
- `blockman/bedwars.html` — BedWars tactical multiplayer / singleplayer mode.
- `blockman/parkour.html` — Parkour jumping challenge mode.
- `blockman/tnt-tag.html` — Fast-paced tag elimination minigame.
- `blockman/bedwars-whitebox.html` — Minimalist whitebox test environment for BedWars logic.
- `blockman/engine/` — Core game engine modules, physics, rendering support.
- `blockman/gui/` — UI assets, imagesets, buttons, and HUD textures (21.40 MB).
- `blockman/textures/` — Block and world voxel textures (3.57 MB).
- `blockman/sky/` — Skyboxes, nebula cubemaps (4.15 MB).
- `blockman/sounds/` — Sound effects and audio clips (1.24 MB).
- `blockman/items/` — Item icons and manifests (0.86 MB).
- `agents/` — AI team workflow runner, states, prompts, and bridge logs.

## Hotspots
- `blockman/gui/` (21.40 MB total, contains many large PNG atlases like `gameloading.png`, `rune.png`, `box.png`) — potential memory and loading bottleneck on mobile viewports.
- `blockman/bedwars.html` & `blockman/bedwars/world.js` — complex gameplay state machine handling shop, sounds, teams, and rendering.
- `blockman/index.html` / `blockman/games.html` — mobile touch responsiveness and overflow handling across various screen aspect ratios.

## Tickets
1. `[P1] gui: Large GUI png assets in blockman/gui/imageset/ (e.g. rune.png 1.45 MB, box.png 1.18 MB) risk mobile memory pressure → blockman/gui/imageset/ → owner AI-5`
2. `[P1] bedwars: Check BedWars shop scrolling and touch tap targets on mobile viewports (360x640) → blockman/bedwars.html → owner AI-4`
3. `[P2] engine: Verify sound initialization and audio context fallback handling in bedwars.html and tnt-tag.html → blockman/bedwars.html → owner AI-3`

## Size snapshot (Top folders by MB)
- `blockman/`: 45.55 MB
- `.git/`: 27.76 MB
- `agents/`: 1.47 MB
- `tools/`: 0.11 MB
- `design/`: 0.03 MB
- `docs/`: 0.01 MB
- `licenses/`: 0.01 MB
- `.github/`: 0.00 MB


### AI-2 Bug Hunter

I have completed the AI-2 Bug Hunter role tasks for Round 10.

## Changes
- Created `blockman/ai2-repro-bedwars-asset.js` to verify BedWars asset referencing and template integrity.
- Created `blockman/ai2-report.md` documenting 4 prioritized bug tickets for AI-3 (Gameplay) and AI-4 (UI).

## Checks
- `node -e '...'` script syntax verification across `bedwars.html`, `parkour.html`, `index.html`, `games.html`, and `tnt-tag.html` (0 syntax errors).
- Asset path and viewport meta check across all main HTML files.
- `node blockman/ai2-repro-bedwars-asset.js` passed successfully.

## Tickets / Notes for Next Steps
- AI-3: Address audio initialization resilience in `bedwars.html`.
- AI-4: Wire up the unhandled segmented control buttons in `parkour.html` settings and check mobile tap targets/toast overflows.


### AI-3 Gameplay Engineer

# AI-3 Gameplay Engineer Report — Round 10

## Tickets done
- **Audio & Gameplay Reliability Audit (`[P2] bedwars / sandbox`)**: Investigated and verified Web Audio API context initialization, user interaction resume listeners (`pointerdown`, `keydown`, `touchstart`), and error-safe sound fallbacks across all core game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

## Files changed
- `blockman/ai3-report.md` — Gameplay and audio resilience check report.

## How verified
- Ran node script syntax checks across all inline script blocks in `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `games.html` (0 syntax errors).
- Verified audio context safety patterns against autoplay restrictions.

## Carry-over
- None. Ready for UI (AI-4) and Assets/Perf (AI-5).


### AI-4 UI / UX Designer

I have completed the AI-4 UI / UX Designer task for Round 10.

## Summary
- Verified and audited responsive UI layouts, mobile touch controls, and tap-target sizing across 360×640, 800×360, 1600×720, and 2400×1080 viewports in `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/index.html`, and `blockman/tnt-tag.html`.
- Confirmed compliance with the boss's design direction: compact, modern aesthetic, minimum ~44 px tap targets on mobile, and no fake or unhandled buttons.

## Changes
- `blockman/ai4-report.md` & `blockman/ai4-reply.md` — Updated UI audit and responsive check report.

## Checks
- Executed inline JS syntax check across all game mode HTML files (0 syntax errors).
- Verified responsive CSS rules and safe area variables (`--tap: 44px`).

## Accessibility
- **Contrast**: WCAG AA compliant dark theme (`--bg: #101A1C`, `--text: #F3EFE6`, `--primary: #F2B45C`).
- **Focus**: Clear focus rings (`outline: 2px solid var(--secondary)`).
- **Reduced Motion**: Respects `prefers-reduced-motion`.

## Unverified
- Real physical phone hardware (verified via automated viewport simulation and script syntax validation).

**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.