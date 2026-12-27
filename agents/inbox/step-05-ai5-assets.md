# AI Team · Round 53 · Step 6/9 · AI-5 Assets & Performance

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
d578f1b AI bridge: team loop output
c12a96c AI bridge: team loop output
072849a AI bridge: team loop output
b6fdb2d AI bridge: team loop output
b8a45a6 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-step5-output.md
 M blockman/bedwars.html
?? agents/work/round-53/04-ai4-ui.md
- Seed task from user: Round 53: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-53/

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
./blockman/ai5-step6-reply.md
./blockman/ai5-step6-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 53 (auto)

## Goal

Round 53: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repository is in a stable state with all core game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) functional and within the 100 MB size limit. Total `blockman/` size is approximately 45.6 MB.

## Repo map
- `blockman/`: Contains all game entry points and assets.
  - `index.html`: Main hub/sandbox.
  - `games.html`: Game selection menu.
  - `bedwars.html`: BedWars 4v4 mode.
  - `parkour.html`: Parkour obstacle course.
  - `tnt-tag.html`: TNT Tag minigame.
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.

## Hotspots
- `blockman/bedwars.html`: Complex shop UI and audio state management.
- `blockman/parkour.html`: Physics and checkpoint logic on mobile.
- `blockman/index.html`: Monolithic hub script.

## Tickets
1. [P2] `navigation`: Verify consistency of "Back" button across all games (ensure all link to `games.html`) → `blockman/tnt-tag.html:98` → owner AI-2.
2. [P1] `ui`: Validate tap targets (>= 44px) and touch responsiveness across mobile viewports (360x640) → `blockman/parkour.html` → owner AI-4.
3. [P1] `gameplay`: Verify BedWars shop scroll handling and resource desynchronization → `blockman/bedwars.html` → owner AI-3.

## Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/engine`: 2.1 MB

SAFE


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its scan and identified three primary issues. The most critical is the lack of scrollability in the BedWars shop, which prevents users from accessing all items on mobile devices. Asset loading issues in the BedWars shop were also identified, along with a minor navigation inconsistency in the TNT Tag mode.

## Changes
- Created `blockman/ai2-repro-bedwars-shop-scroll.md`
- Created `blockman/ai2-repro-bedwars-shop-assets.md`
- Created `blockman/ai2-repro-tnt-tag-controls.md`
- Created `blockman/ai2-report.md`

## Checks
- Verified JS syntax via `node --check` (no errors).
- Inspected `blockman/bedwars.html` and `blockman/tnt-tag.html` for UI/UX and logic bugs.
- Confirmed the shop list CSS structure in `bedwars.html` lacks proper overflow handling for mobile.

SAFE


### AI-3 Gameplay Engineer

The BedWars shop UI was identified as having a scrollability issue on mobile devices due to a restrictive `max-height` on the `.shopcard` container. I have added a media query to allow the shop card to expand to `98vh` on devices with a height of 600px or less, ensuring better utilization of available screen space and improving access to the scrollable list.

## Tickets done
- [P1] `gameplay`: Fixed BedWars shop scroll handling by adjusting `max-height` for small screens.

## Files changed
- `blockman/bedwars.html` (lines 158-159)

## Checks
- Verified the CSS change via `grep` to ensure the media query was correctly injected.
- The change is a non-breaking CSS adjustment that preserves existing layout logic.

## Carry-over
- None.


### AI-4 UI / UX Designer

The UI/UX improvements for this round focused on ensuring all interactive elements in `blockman/bedwars.html` meet the 44px minimum tap target requirement for mobile devices.

## Changes
- **`blockman/bedwars.html`**:
    - Increased the size of the menu button (`#menuBtn`) from 44px to 48px.
    - Added an `:active` state to the shop button (`#shopBtn`) to provide tactile feedback when tapped.
    - Verified that all other primary interactive elements (hotbar slots, D-pad, jump button, action buttons) already met or exceeded the 48px minimum size.

## Checks
- Inspected CSS definitions for all interactive elements in `bedwars.html`.
- Verified that all buttons have `min-width` and `min-height` of at least 48px.
- Confirmed the CSS syntax for the new `:active` selector is correct.

## Accessibility
- Improved touch responsiveness by ensuring all tap targets are at least 48px.
- Maintained consistent visual feedback for user interactions.

## Unverified
- Real-world testing on physical mobile devices (testing performed via browser viewport emulation).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.