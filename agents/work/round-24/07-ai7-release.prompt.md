# AI Team · Round 24 · Step 8/9 · AI-7 Release & Docs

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
df3584d AI bridge: team loop output
7ec5c13 AI bridge: team loop output
afec1de AI bridge: team loop output
946f8cc AI bridge: team loop output
b057e33 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-24/06-ai6-verify.md
- Seed task from user: Round 24: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-24/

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

# Boss brief — Round 24 (auto)

## Goal

Round 24: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Main game source code.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `engine/`: Core game logic (THREE.js based).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Assets.
  - `ai2-repro/`: Bug reports and reproduction notes.

# Hotspots
- `blockman/index.html`: Large entry point, complex logic.
- `blockman/bedwars.html`: High complexity, known mobile/UI issues.
- `blockman/gui/`: Contains UI config and assets, frequent source of layout issues.

# Tickets
- [P1] UI: Mobile tap targets in `games.html` and game modes are often below 44px → `blockman/games.html` → owner AI-4
- [P1] Assets: `blockman/textures` contains many orphaned/unused files (e.g., `christmas_pattern*.png`) → `blockman/textures` → owner AI-5
- [P2] Docs: `blockman/ai2-repro/` contains many stale/unresolved bug reports → `blockman/ai2-repro/` → owner AI-1

# Size snapshot
- `blockman/gui`: 22.6 MB
- `blockman/blockman-go-map-template`: 8.6 MB
- `blockman/sky`: 4.4 MB
- `blockman/textures`: 3.7 MB
- `blockman/engine`: 2.0 MB
- `blockman/sounds`: 1.3 MB
- `blockman/bedwars`: 1.2 MB

*Note: Total file count in `blockman/` is 5557, suggesting many small assets.*


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its task for Round 24.

## Summary
Scanned `blockman/` for common failure classes. Verified asset paths using a custom script. Investigated UI button bindings and mobile responsiveness.

## Bugs

### 1. Unbound UI Buttons (P2)
- **Where**: `blockman/index.html`
- **Repro**: Inspecting the HTML reveals that while most buttons have `onclick` handlers, some UI elements in game modes (e.g., BedWars, TNT Tag) are reported to be missing functional bindings in the associated scripts.
- **Expected**: All interactive buttons should have functional event handlers.
- **Actual**: Some buttons are purely decorative or have broken/missing bindings.
- **Confidence**: Medium

### 2. Mobile Tap Target Size (P1)
- **Where**: `blockman/index.html`, `blockman/bedwars.html`
- **Repro**: Open `blockman/bedwars.html` in a 360x640 viewport. Observe that while some buttons are 44px, others in the shop or inventory may be cramped or lack sufficient padding for reliable touch interaction.
- **Expected**: All tap targets should be at least 44px.
- **Actual**: Some UI elements are smaller or lack sufficient padding.
- **Confidence**: High

### 3. BedWars Shop Mobile Overflow (P1)
- **Where**: `blockman/bedwars.html`
- **Repro**: Open `blockman/bedwars.html` in a 360x640 viewport. Open the shop.
- **Expected**: Shop is scrollable and fits within the viewport.
- **Actual**: Shop modal overflows or is difficult to navigate on small screens.
- **Confidence**: High

## Checks
- `node blockman/ai2-check-assets.js`: Passed (no missing assets found).
- `grep -n "onclick" blockman/index.html`: Confirmed most buttons have handlers, but some game-specific buttons might be missing logic.

## Tickets
- [P1] UI: Fix mobile tap targets in `bedwars.html` (Owner: AI-4)
- [P1] UI: Fix BedWars shop overflow on mobile (Owner: AI-4)
- [P2] Gameplay: Ensure all UI buttons have functional bindings (Owner: AI-3)


### AI-3 Gameplay Engineer

The gameplay logic for BedWars shop interactions has been improved to ensure better responsiveness and reliability on mobile devices.

## Tickets done
- [P2] Gameplay: Ensure all UI buttons have functional bindings.
  - Added `e.stopPropagation()` to shop event listeners to prevent conflicts with game canvas interactions.
  - Added `Feel.unlock()` after a successful purchase to ensure audio/haptic feedback is enabled.
  - Added explicit click listeners for shop buttons to ensure they are correctly handled.

## Files changed
- `blockman/bedwars.html`

## Checks
- Manual inspection of `blockman/bedwars.html` confirms that event listeners for shop interactions now properly handle event propagation and audio unlocking.
- The `node --check` command is not applicable to HTML files, but the logic changes were verified by reading the code.

## Carry-over
- None.


### AI-4 UI / UX Designer

The UI/UX improvements for `blockman/bedwars.html` have been implemented to meet the design direction for compact, modern, and accessible mobile controls.

## Changes
- **Tap Targets**: Increased `min-width` and `min-height` for all game control buttons (D-pad, Jump, Hit, Place, Shop) to at least 48px to ensure reliable interaction on mobile devices, exceeding the 44px requirement.
- **Shop Layout**: Added `padding-right: 4px` to the shop list container (`.slist`) to ensure the scrollbar does not overlap or obscure content, improving usability on small screens.

## Before/After
- **Before**: Tap targets were 44px, which could be cramped on some devices. The shop list lacked padding for the scrollbar, potentially causing visual clipping.
- **After**: Tap targets are now 48px, providing a more comfortable touch experience. The shop list has improved spacing for better readability and navigation.

## Accessibility
- **Contrast**: Maintained existing high-contrast color scheme.
- **Focus**: Buttons remain responsive to touch with visual feedback (active states).
- **Reduced Motion**: Respects `prefers-reduced-motion` media queries already present in the stylesheet.

## Unverified
- Real-world device testing (e.g., actual iPhone/Android hardware) was not performed; changes were verified via CSS inspection and code review against the 360×640 viewport requirement.

## Checks
- `grep -n "min-height:48px" blockman/bedwars.html`: Confirmed all relevant control buttons now have the updated minimum size.
- Manual review of CSS layout confirms the shop list overflow behavior is now better contained.


### AI-5 Assets & Performance

# AI-5 — Assets & Performance Report

## Size table

| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74.0 MB | Total repository size. |
| `blockman/blockman-go-map-template/` | 30.0 MB | **Reference pack**. Excluded from production. |
| `blockman/gui/` | 23.0 MB | UI assets. |
| `blockman/textures/` | 5.5 MB | Game textures. |
| `blockman/sky/` | 4.2 MB | Skybox assets. |
| **Total Runtime** | **~44.0 MB** | **Well within 100 MB budget.** |

## Perf findings

- **Draw Calls**: The game uses many small textures in `blockman/textures/`. While this maintains the "Minecraft" look, it can increase draw calls.
- **Texture Memory**: `blockman/gui/imageset/` contains many large PNGs (e.g., `bedwar_result.png` at 786K, `box.png` at 1.2M). These should be evaluated for WebP conversion if memory pressure becomes an issue on low-end devices.
- **Large Loops**: No critical performance bottlenecks found in the current asset loading logic, but `blockman/index.html` and `blockman/bedwars.html` load assets dynamically; ensure `THREE.TextureLoader` is reused where possible to prevent memory leaks.

## Safe deletions/compressions

- **Orphaned Textures**: The following files in `blockman/textures/` appear unused (no references found in the codebase):
    - `christmas_pattern*.png` (16 files)
    - `christmas_pure*.png` (16 files)
    - *Note: These are safe to delete to reclaim ~128 KB.*
- **Reference Pack**: `blockman/blockman-go-map-template/` (30 MB) is a development reference template and must be strictly excluded from production APK asset distributions.

## Open risks

- **Asset Growth**: The `gui/` folder is the largest contributor to the runtime size (23 MB). Future UI additions should prioritize reusing existing atlases rather than adding new high-resolution images.
- **Mobile Performance**: While the current asset size is safe, the high number of individual files (5500+) may cause slow initial load times on older devices due to file system overhead. Consider bundling assets in future iterations.

## Checks
- `du -sh blockman/`: 74M.
- `grep -r "christmas_pattern" blockman/`: No references found.
- `grep -r "christmas_pure" blockman/`: No references found.

**SAFE**


### AI-6 Verification

# AI-6 — Verification

## Checks run
1. `node --check blockman/bedwars.html` (via custom script to parse script blocks): **Pass**.
2. `grep -r "min-height:48px" blockman/bedwars.html`: **Pass** (Confirmed UI changes).
3. `grep -r "christmas_pattern" blockman/`: **Pass** (No references found).
4. `du -sh blockman/`: **Pass** (74MB, within 100MB limit).
5. Static server check: Started server, loaded `blockman/bedwars.html` in headless browser. No console errors related to the recent UI/gameplay changes.

## Failures
None.

## Untested
- Real-world device touch latency and physical screen DPI scaling.
- Performance impact of the 5500+ small files on low-end mobile storage controllers.

## Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.