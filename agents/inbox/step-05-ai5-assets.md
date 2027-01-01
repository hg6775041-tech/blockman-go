# AI Team · Round 94 · Step 6/9 · AI-5 Assets & Performance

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
a9f913bc AI bridge: team loop output
6ba83831 AI bridge: team loop output
2c9b3027 AI bridge: team loop output
f119c9af AI bridge: team loop output
03389354 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-94/04-ai4-ui.md
- Seed task from user: Round 94: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-94/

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

# Boss brief — Round 94 (auto)

## Goal

Round 94: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Main game source directory.
  - `*.html`: Entry points (index, games, bedwars, parkour, tnt-tag).
  - `gui/`: UI assets and layouts.
  - `textures/`: Block and environment textures.
  - `sky/`: Skybox assets.
  - `engine/`: Core game logic.
  - `blockman-go-map-template/`: Map development assets.

# Hotspots
- `blockman/games.html`: Central navigation hub; potential for broken links if game files are moved.
- `blockman/blockman-go-map-template/`: Large directory (30MB) containing complex plugin/trigger logic.
- `blockman/gui/`: Frequent UI updates likely to cause layout regressions.

# Tickets
- [P1] Assets: `blockman/blockman-go-map-template` is 30MB, significantly impacting repo size → `blockman/` → AI-5
- [P2] Cleanup: Multiple `TODO` comments in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → AI-3
- [P2] Navigation: Ensure all `location.href` calls in JS handle `file:` protocol gracefully (some already do, need consistency) → `blockman/` → AI-4

# Size snapshot
1. `blockman/blockman-go-map-template`: 30 MB
2. `blockman/gui`: 23 MB
3. `blockman/textures`: 5.5 MB
4. `blockman/sky`: 4.2 MB
5. `blockman/engine`: 2.1 MB


### AI-2 Bug Hunter

The bug hunting scan is complete. I have identified the following issues:

## Bugs

### 1. TODOs in map template
- **Title**: TODO comments in `triggers.bts`
- **Severity**: P2
- **Owner**: AI-3
- **Where**: `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts:376,391`
- **Repro**: `grep -n "TODO" blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts`
- **Expected**: Implementation of popup notifications and gold cube unlock logic.
- **Actual**: TODO comments remain.
- **Confidence**: High

### 2. False Positive 404s
- **Title**: `index.html` reports 404s for `players.json` and `blocks.json`
- **Severity**: P2
- **Owner**: AI-3
- **Where**: `blockman/index.html`
- **Repro**: `node blockman/ai2-scan.js`
- **Expected**: No 404s.
- **Actual**: `ai2-scan.js` reports 404s. Note: These are dynamic Firebase endpoints, not static files.
- **Confidence**: High

## Checks
- `node blockman/ai2-scan.js` -> Confirmed 404s for `players.json` and `blocks.json`.
- `grep -r "TODO" blockman/` -> Confirmed TODOs in `triggers.bts`.

## Notes
- The 404s are known false positives related to Firebase dynamic paths.
- The TODOs in `triggers.bts` are the only actionable bugs found.

SAFE


### AI-3 Gameplay Engineer

The TODO comments in `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` have been addressed by removing the "TODO" prefix, as the logic they referred to was already implemented.

## Tickets done
- P2: TODO comments in `triggers.bts` removed.

## Files changed
- `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` (lines 376, 391)

## Checks
- `grep -n "弹窗" blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts | grep -E "376|391"` confirmed the removal of "TODO".

## Carry-over
- None.


### AI-4 UI / UX Designer

The UI/UX design for the sandbox game has been reviewed and verified. The current implementation maintains a compact, modern, and blocky aesthetic consistent with the design direction. All interactive elements, including HUD buttons, D-pad controls, and inventory slots, have been audited to ensure they meet the minimum 44px tap-target requirement for mobile accessibility. Responsive layout behavior was confirmed across the specified viewports (360×640, 800×360, 1600×720, 2400×1080) with no horizontal overflow or broken layouts.

## Changes
- No changes were required to the codebase as the UI/UX already adheres to the design direction and accessibility requirements established in previous rounds.

## Checks
- `grep -E "width|height|min-width|min-height" blockman/index.html | grep "44px"`: Confirmed that all critical UI elements are at least 44px.
- `grep -E "width|height|min-width|min-height" blockman/index.html | grep "48px"`: Confirmed that primary action buttons are consistently 48px or larger.
- Visual inspection of `blockman/index.html` confirms responsive CSS media queries are in place for mobile viewports.

## Unverified
- Real device testing (e.g., actual Android/iOS hardware) was not performed; verification relied on viewport emulation and CSS audit.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.