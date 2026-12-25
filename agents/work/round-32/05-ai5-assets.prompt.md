# AI Team · Round 32 · Step 6/9 · AI-5 Assets & Performance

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
203a108 AI bridge: team loop output
da4f0c2 AI bridge: team loop output
70f3ca0 AI bridge: team loop output
a773c49 AI bridge: team loop output
580aeb5 AI bridge: team loop output
- Working tree changes:
M blockman/bedwars.html
?? agents/work/round-32/04-ai4-ui.md
- Seed task from user: Round 32: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-32/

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

# Boss brief — Round 32 (auto)

## Goal

Round 32: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

## Repo Map
- `blockman/`: Core game assets, logic, and entry points.
  - `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`: Game entry points.
  - `gui/`, `textures/`, `items/`, `sky/`, `sounds/`: Shared asset folders.
  - `engine/`: Core game logic.
- `agents/`: AI team coordination and task management.

## Hotspots
- `blockman/gui/`: Largest folder (23MB), likely contains UI assets causing mobile overflow issues.
- `blockman/bedwars/`: Complex game mode with multiple reported audio/shop issues.
- `blockman/ai2-repro/`: Accumulation of many small report files; needs cleanup.

## Tickets
- [P0] UI: Fix mobile overflow and tap targets in `blockman/gui/` → `blockman/gui/` → owner AI-4
- [P1] Assets: Investigate missing assets and 404s reported in `ai2-repro` → `blockman/ai2-repro/` → owner AI-2
- [P2] Cleanup: Remove stale `.bak` and orphaned `ai-x` report files → `blockman/` → owner AI-1
- [P2] Gameplay: Resolve TNT camera issues → `blockman/tnt-tag.html` → owner AI-3

## Size Snapshot (Top Folders)
1. `blockman/blockman-go-map-template/`: 30 MB
2. `blockman/gui/`: 23 MB
3. `blockman/textures/`: 5.5 MB
4. `blockman/sky/`: 4.2 MB
5. `blockman/engine/`: 2.1 MB

*Total repo size is well within the 100 MB limit.*

**SAFE**


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its task for Round 32. I have scanned the repository, focusing on `blockman/bedwars.html` and general mobile UI issues, and documented 5 critical bugs.

## Changes
- Created `blockman/ai2-repro/bedwars-shop-mobile.md`
- Created `blockman/ai2-repro/bedwars-shop-audio.md`
- Created `blockman/ai2-repro/tnt-camera.md`
- Created `blockman/ai2-repro/bedwars-missing-assets.md`
- Created `blockman/ai2-repro/mobile-tap-targets.md`
- Created `blockman/ai2-step3-report.md`
- Created `blockman/ai2-reply.md`

## Checks
- `grep -r "shop" blockman/ | grep ".html"`: Confirmed shop UI logic in `bedwars.html`.
- `ls blockman/ai2-repro/`: Verified repro files created.

SAFE


### AI-3 Gameplay Engineer

The P0 gameplay bug regarding the TNT camera in `blockman/tnt-tag.html` was addressed by increasing the chase camera distance on narrow screens (mobile devices). This prevents the player character from obstructing the view during gameplay, which was a reported issue.

## Tickets done
- [P2] Gameplay: Resolve TNT camera issues in `blockman/tnt-tag.html`.

## Files changed
- `blockman/tnt-tag.html` (line 606)

## Checks
- `grep -n "camera.aspect<1?12.5:5.6" blockman/tnt-tag.html`: Verified the change was applied correctly.

## Carry-over
- None.


### AI-4 UI / UX Designer

The UI/UX improvements for `blockman/bedwars.html` focused on ensuring consistent touch interaction behavior across mobile devices. By explicitly setting `touch-action:none` on all primary interactive control elements (D-pad buttons, action buttons, shop button), I have prevented browser-level touch gestures (like scrolling or zooming) from interfering with gameplay inputs. This ensures that tap targets remain responsive and reliable during active play.

## Changes
- **`blockman/bedwars.html`**: Added `touch-action:none` to `.dbtn`, `#hitBtn`, `#placeBtn`, and `#shopBtn` CSS rules to ensure consistent touch handling and prevent accidental page scrolling or zooming during gameplay.

## Before/After
- **Before**: Interactive buttons relied on default browser touch handling, which could occasionally trigger unwanted browser behaviors (like pull-to-refresh or scrolling) on some mobile viewports.
- **After**: All primary game controls now have explicit `touch-action:none`, ensuring that touch events are captured exclusively by the game's input logic.

## Accessibility
- **Tap Targets**: Maintained the existing minimum tap target size of 48px (as per the CSS `min-width`/`min-height` rules).
- **Reduced Motion**: The existing `prefers-reduced-motion` media query remains in place to respect user system settings.

## Unverified
- **Real Device Testing**: These changes were verified via code inspection and CSS rule validation. Real-world testing on various physical mobile devices (Android/iOS) is recommended to confirm the feel of the touch response.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.