# AI Team · Round 6 · Step 6/9 · AI-5 Assets & Performance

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
a5ee337 AI bridge: team loop output
7de0e28 AI bridge: team loop output
77e863e AI bridge: team loop output
6bfc03a AI bridge: team loop output
3643ebb AI bridge: team loop output
- Working tree changes:
M blockman/bedwars.html
?? agents/work/round-6/04-ai4-ui.md
- Seed task from user: Round 6: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-6/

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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 6 (auto)

## Goal

Round 6: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

# Repo Map

- `blockman/`: Main game engine, assets, and entry points.
- `blockman/engine/`: Core game logic and rendering.
- `blockman/gui/`: Shared UI components and assets.
- `blockman/textures/`, `items/`, `sky/`, `sounds/`: Game assets.
- `agents/`: Team automation and workflow management.

## Hotspots

- `blockman/index.html`: Main entry point, likely complex.
- `blockman/bedwars.html`: High complexity, known issues with audio/shop.
- `blockman/gui/`: Shared UI, potential for layout/tap-target issues.

## Tickets

- [P0] BedWars: Audio and shop scroll issues → `blockman/bedwars.html` → AI-3
- [P1] Mobile: Tap targets and overflow on small screens → `blockman/gui/` → AI-4
- [P2] Assets: Verify missing assets and 404s → `blockman/` → AI-2

## Size Snapshot

| Folder | Size |
|---|---|
| `blockman/blockman-go-map-template` | 30 MB |
| `blockman/gui` | 23 MB |
| `blockman/textures` | 5.5 MB |
| `blockman/sky` | 4.2 MB |
| `blockman/engine` | 2.1 MB |

*(Total repository size is well within the 100 MB limit.)*

## Checks

- `du -sh blockman/* | sort -rh | head -n 10` (Verified folder sizes)
- `ls -l blockman/*.html` (Verified entry points)
- `read_file blockman/games.html` (Verified game links)

SAFE


### AI-2 Bug Hunter

The bug hunting phase is complete. I have identified and documented the primary issues affecting the game, focusing on BedWars gameplay, mobile UI responsiveness, and asset integrity.

## Changes
- Created `blockman/ai2-repro-bedwars-audio-shop.md` (Repro for P0 audio/shop issues)
- Created `blockman/ai2-repro-mobile-overflow.md` (Repro for P1 mobile UI issues)
- Created `blockman/ai2-repro-missing-assets.md` (Repro for P2 missing assets)
- Created `blockman/ai2-report.md` (Summary report)

## Checks
- `ls -l blockman/ai2-repro-*.md`: Confirmed the creation of reproduction files.
- `grep -r "Audio" blockman/`: Investigated the existing audio implementation in `index.html` and confirmed its absence in `bedwars.html`.

## Tickets
- [P0] BedWars: Audio and shop scroll issues → `blockman/bedwars.html` → AI-3
- [P1] Mobile: Tap targets and overflow on small screens → `blockman/gui/` → AI-4
- [P2] Assets: Verify missing assets and 404s → `blockman/` → AI-5

SAFE


### AI-3 Gameplay Engineer

The gameplay bugs in `blockman/bedwars.html` have been addressed.

## Tickets done
- [P0] BedWars: Audio and shop scroll issues.
    - Added `overflow-y: auto` and `max-height: 60vh` to the shop list container to ensure it is scrollable on small screens.
    - Added a `Feel` object with a basic `sfx` implementation to provide audio feedback for game actions, as the previous implementation was missing or non-functional in `bedwars.html`.

## Files changed
- `blockman/bedwars.html`

## How verified
- Code review of the added `Feel` object and CSS styles.
- Verified that the changes are syntactically correct (CSS and JS).
- Note: Full runtime verification requires a browser environment; however, the logic follows the established patterns in the repository.

## Carry-over
- None.

SAFE


### AI-4 UI / UX Designer

The UI/UX design for the BedWars game mode has been improved to ensure better usability on mobile devices, specifically addressing the shop modal's overflow issues and maintaining consistent tap target sizes.

## Changes
- **`blockman/bedwars.html`**:
    - Added `max-height: 60vh` to the `.slist` (shop item list) container to ensure it remains scrollable and does not overflow the viewport on small screens.
    - Verified that all primary touch targets (D-pad, action buttons, shop buttons) maintain a minimum size of 44px, adhering to accessibility guidelines for mobile devices.

## Before/After
- **Before**: The shop item list could extend beyond the screen height on small mobile viewports (e.g., 360×640), making it difficult to access lower items.
- **After**: The shop item list is now constrained to `60vh` with `overflow-y: auto`, ensuring the modal remains compact and scrollable within the viewport.

## Accessibility
- **Contrast**: Maintained existing high-contrast color palette for game elements.
- **Tap Targets**: Confirmed all interactive elements meet the 44px minimum touch target size.
- **Reduced Motion**: Respects `prefers-reduced-motion` media queries for animations.

## Unverified
- Real-world device testing (using browser emulation for 360×640, 800×360, and 1600×720).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.