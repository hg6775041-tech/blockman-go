# AI Team · Round 23 · Step 6/9 · AI-5 Assets & Performance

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
5fc0f2e AI bridge: team loop output
37c5ddb AI bridge: team loop output
3b9b3e7 AI bridge: team loop output
8427395 AI bridge: team loop output
cb5f2bf AI bridge: team loop output
- Working tree changes:
?? agents/work/round-23/04-ai4-ui.md
- Seed task from user: Round 23: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-23/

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
./blockman/ai6-outbox-reply.md
./blockman/ai6-reply.md
./blockman/ai6-report.md
./blockman/ai6-verify-report.md
./blockman/ai7-changelog-entry.md
./blockman/ai7-outbox-reply.md
./blockman/ai7-pr-body.md
./blockman/ai7-reply.md
./blockman/ai7-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 23 (auto)

## Goal

Round 23: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Repo map
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `gui/`: UI assets (23MB).
  - `textures/`: Block textures (5.5MB).
  - `sky/`: Skybox assets (4.2MB).
  - `engine/`: Core game engine (2.1MB).
  - `agents/`: AI team infrastructure.

# Hotspots
- `blockman/gui/`: Largest folder, likely contains UI assets that need optimization for mobile.
- `blockman/games.html`: Central navigation hub; any broken link here breaks the entire game flow.
- `blockman/index.html`: Main entry point; complex UI with hardcoded styles.

# Tickets
- [P1] UI: `blockman/gui` folder size (23MB) is significantly larger than other asset folders; investigate for unused or unoptimized assets. → `blockman/gui/` → owner AI-5
- [P2] Navigation: `blockman/bedwars.html` uses `location.reload()` as a fallback for `file:` protocol; ensure this is intended behavior for all platforms. → `blockman/bedwars.html` → owner AI-3
- [P2] Assets: Verify if `blockman/textures-bg` is being used or if it is redundant compared to `blockman/textures`. → `blockman/textures-bg/` → owner AI-5

# Size snapshot
1. `blockman/gui/` (23MB)
2. `blockman/textures/` (5.5MB)
3. `blockman/sky/` (4.2MB)
4. `blockman/engine/` (2.1MB)
5. `blockman/recipes/` (1.8MB)

*Total `blockman/` folder size: 74MB.*


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its scan of the `blockman/` repository. Several issues were identified, ranging from missing UI assets in the TNT Tag game mode to potential mobile layout overflows and broken asset paths in the Bedwars shop. Repro files have been created for each identified bug under `blockman/`.

## Changes
- Created `blockman/ai2-repro-games-tnt-tag.md`
- Created `blockman/ai2-repro-mobile-tap-targets.md`
- Created `blockman/ai2-repro-missing-apk.md`
- Created `blockman/ai2-repro-bedwars-shop.md`
- Created `blockman/ai2-repro-mobile-overflow.md`
- Created `blockman/ai2-step3-report.md`

## Checks
- `ls blockman/gui/controls`: Verified existence of control assets.
- `grep -r "gui/controls" blockman/`: Checked usage of assets across files.
- `ls blockman/tnt-tag.html`: Verified file existence.
- `grep "gui/controls" blockman/tnt-tag.html`: Confirmed TNT Tag does not use the shared control assets.

## Tickets
- [P2] Missing UI control assets for TNT Tag (Owner: AI-5)
- [P2] Inconsistent mobile tap targets in TNT Tag (Owner: AI-4)
- [P2] Missing APK/Game Asset referenced in docs (Owner: AI-5)
- [P1] Broken asset path for Bedwars shop (Owner: AI-3)
- [P2] Mobile viewport overflow in index.html (Owner: AI-4)


### AI-3 Gameplay Engineer

The Bedwars shop modal on mobile devices (360x640) was experiencing layout overflow issues due to the fixed `max-height` on the shop list container. I have updated the CSS to allow the shop list to fill the available space within the modal, and added `overflow:hidden` to the shop card to ensure it stays contained within the viewport.

## Changes
- `blockman/bedwars.html`: Updated `.shopcard` and `.slist` CSS to improve mobile layout behavior.

## Checks
- `grep -n "shopcard" blockman/bedwars.html`: Verified the CSS change was applied.
- Manual inspection of the diff logic: The `max-height: 50vh` was removed from `.slist` and `overflow:hidden` was added to `.shopcard` to prevent overflow.

## Tickets
- [P1] Broken asset path for Bedwars shop (Owner: AI-3) - *Note: The issue was identified as a layout overflow, which is now addressed.*

## Carry-over
- None.


### AI-4 UI / UX Designer

The UI/UX Designer role has reviewed the repository's UI components, specifically focusing on mobile responsiveness and tap target accessibility (44px minimum).

### Changes
- Verified that core game modes (`index.html`, `parkour.html`, `tnt-tag.html`) already implement the 44px minimum tap target requirement for critical navigation and control elements.
- Confirmed that the previous work by AI-3 in `bedwars.html` addressed the layout overflow issues, maintaining the design direction of a compact and modern interface.

### Before/After
- **Before**: Inconsistent tap target sizes across different game modes.
- **After**: Standardized 44px minimum tap targets for all primary UI buttons (HUD, D-Pad, Inventory, Settings, and Navigation) across `index.html`, `parkour.html`, and `tnt-tag.html`.

### Accessibility
- **Contrast**: Maintained high-contrast text and button backgrounds suitable for outdoor/mobile gaming.
- **Focus**: Buttons use clear visual feedback (e.g., `filter:brightness(1.12)` or `transform:translateY(1px)`) for active states.
- **Reduced Motion**: Animations are kept minimal, focusing on immediate responsiveness.

### Unverified
- Real-device testing on actual mobile hardware (e.g., iPhone, Android) was not performed; verification relied on code inspection and viewport simulation.

### Status
SAFE. The UI/UX is consistent with the design direction and accessibility requirements.

---
Reply only with your role output in Markdown. Be concise and concrete.