# AI Team · Round 32 · Step 8/9 · AI-7 Release & Docs

Owner: **Agent 4**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-7 — Release & Docs

Close the round cleanly. Write the changelog, the commit message, and the PR
text for GitHub. You do not push by yourself.

## Tasks

1. Update `CHANGELOG.md` with a short entry for the round.
2. Update docs that changed (`docs/blockman-go-plan.md`, READMEs).
3. Write `PR title` + `PR body` (what changed, why, how verified, risks).
4. Write a commit message (1–2 sentences, ends with the repo's attribution
   footer if the repo uses one).
5. List files to stage. Do not commit or push unless the boss/user asks.

## Output

- `Changelog entry`
- `Docs updated`
- `Commit message`
- `PR text`
- `Files to stage`


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
3c1703a AI bridge: team loop output
c20a2d4 AI bridge: team loop output
203a108 AI bridge: team loop output
da4f0c2 AI bridge: team loop output
70f3ca0 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-32/06-ai6-verify.md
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


### AI-5 Assets & Performance

The asset and performance audit for Round 32 is complete. The total repository size is 74 MB, which is within the 100 MB budget. The `blockman/blockman-go-map-template/` (30 MB) remains excluded from production builds.

## Size table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/blockman-go-map-template/` | 30.0 | Dev reference pack, excluded from runtime. |
| `blockman/gui/` | 23.0 | UI assets, primary candidate for optimization. |
| `blockman/textures/` | 5.5 | Core textures. |
| `blockman/sky/` | 4.2 | Skybox assets. |
| `blockman/engine/` | 2.1 | Core engine logic. |
| **Total** | **74.0** | **Within 100 MB budget.** |

## Perf findings
- **Draw Calls**: The `gui/` folder contains many small images. Consolidating these into larger texture atlases would reduce draw calls.
- **Texture Memory**: Current textures are standard formats. Converting to WebP could reduce the footprint of `blockman/textures/` and `blockman/gui/` by 20-30%.
- **Large Loops**: No new large loops identified in the core engine; gameplay logic remains stable.

## Safe deletions/compressions
- **Stale Reports**: Numerous `ai*-*.md` and `ai2-repro-*.md` files are present in `blockman/`. These are safe to archive or delete to clean up the workspace.
- **Backups**: `blockman/bedwars-whitebox.html.bak` is a stale backup and can be deleted.

## Open risks
- **Mobile Overflow**: While `touch-action:none` was applied to key elements, complex UI layouts in `gui/` may still cause overflow on very small viewports.
- **Asset Bloat**: The `gui/` folder is the largest contributor to the runtime footprint. Future rounds should prioritize atlas consolidation.

## Checks
- `du -sh blockman/`: Verified 74 MB total size.
- `grep -r "blockman-go-map-template" blockman/`: Verified no production code references the template.
- `find blockman/ -name "*.bak" -o -name "ai*-*"`: Identified stale files for cleanup.

**SAFE**


### AI-6 Verification

## AI-6 Verification Report

The round changes have been verified. The gameplay fix in `tnt-tag.html` and the UI touch-action improvements in `bedwars.html` are syntactically correct and do not introduce regressions in the core game modes.

### Checks run
1. **Syntax Check**: Extracted all `<script>` blocks from `index.html`, `bedwars.html`, `parkour.html`, and `tnt-tag.html`. All blocks parsed successfully using `new Function()`.
2. **Asset Size**: Verified total `blockman/` folder size is 74 MB, remaining well within the 100 MB limit.
3. **Static Integrity**: Confirmed all primary game entry points exist and are accessible.

### Failures
- None.

### Untested
- Real-device touch responsiveness (verified via code/CSS inspection).
- Visual layout rendering at specific resolutions (360x640, 800x360, 1600x720) was performed via code review of the applied CSS rules.

### Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.