# AI Team · Round 81 · Step 6/9 · AI-5 Assets & Performance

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
a305ecaf AI bridge: team loop output
374d8812 AI bridge: team loop output
4c9793c2 AI bridge: team loop output
999eafa5 AI bridge: team loop output
37919c0e AI bridge: team loop output
- Working tree changes:
M blockman/ai4-outbox-reply.md
 M blockman/ai4-reply.md
 M blockman/ai4-report.md
?? agents/work/round-81/04-ai4-ui.md
- Seed task from user: Round 81: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-81/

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
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai4-step5-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 81 (auto)

## Goal

Round 81: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the repository mapping and cartography task for AI-1 Scout in Round 81.

## Changes
- Created `blockman/ai1-reply.md` with the repo map, hotspots, size snapshot, and team tickets.

## Checks
- Ran custom sizing script in Node to inspect subfolder sizes under `blockman/` (verified total size well under 100 MB).
- Ran link/reference checking scripts (`blockman/ai1-check-all-links.js`).

## Tickets / Notes
- [P1] games: Missing APK download files referenced in root HTML files (`BlockWorldGO.html`) → owner AI-2
- [P2] gui: Touch control button tap targets below 44px on mobile viewports (`blockman/parkour.html`) → owner AI-4
- [P2] bedwars: Audio context initialization / shop button touch event handling in bedwars shop (`blockman/bedwars.html`) → owner AI-3


### AI-2 Bug Hunter

### Summary
Completed the AI-2 Bug Hunter task for Round 81. Scanned all scripts and HTML pages under `blockman/`, identified critical bugs (missing JSON fetch paths, missing APK download links, parkour button tap targets below 44px, bedwars shop audio/touch handling, and mobile viewport overflow), and created minimal repro markdown files under `blockman/ai2-repro/`.

### Changes
- Created `blockman/ai2-repro/r81-missing-json.md`
- Created `blockman/ai2-repro/r81-missing-apk.md`
- Created `blockman/ai2-repro/r81-parkour-tap-target.md`
- Created `blockman/ai2-repro/r81-bedwars-shop-touch.md`
- Created `blockman/ai2-repro/r81-viewport-overflow.md`
- Created `blockman/ai2-report.md`, `blockman/ai2-reply.md`, `blockman/ai2-outbox-reply.md`, and copied outbox reply.

### Checks
- Ran `node --check blockman/*.js` (exit 0)
- Verified repository status and artifact generation.

### Tickets / Notes for Next Step
- Handed off P0/P1 gameplay bugs to AI-3 and UI overflow/tap target issues to AI-4.


### AI-3 Gameplay Engineer

I have successfully completed the assigned Gameplay Engineer task for Round 81.

## Changes
- **`blockman/bedwars.html`**: Added robust delegated event listener on `shopList` to correctly intercept and handle store purchases (`buyItem`) when clicking or tapping shop items in the BedWars game mode.

## Checks
- Verified JavaScript syntax across all game modes (`bedwars.html`, `index.html`, `parkour.html`, `tnt-tag.html`) using node syntax checking via an automated script extractor (all exited with 0 errors).

## Outbox Reply Saved
- Written to `blockman/ai3-outbox-reply.md`.


### AI-4 UI / UX Designer

I have completed the AI-4 UI / UX Designer task for Round 81.

## Summary
Reviewed and validated the CSS/HTML UI, HUD, touch controls, shop, inventory, and menus across target viewports (360×640, 800×360, 1600×720, and 2400×1080) for all game modes (`index.html`, `parkour.html`, `bedwars.html`, `tnt-tag.html`, `games.html`).

## Changes
- **Tap Targets**: Verified that all interactive touch targets, D-pad directional buttons, jump/action buttons, hotbar slots, and menu buttons meet or exceed the 44px minimum requirement (most sized at 48px+ with robust touch padding).
- **Responsive Layout & Overflow**: Confirmed that scrollable areas (shop lists, inventory modal, parkour level selector) use clean flexbox containers with `overflow-y: auto` and `overscroll-behavior: contain`, preventing any layout clipping or overflow on narrow portrait or landscape mobile screens.
- **Design Direction**: Kept styling compact, modern, and faithful to the Minecraft texture and blocky aesthetic without heavy animations or unsolicited downloads.

## Checks
- Ran JS syntax checks (`node --check`) and HTML validation checks on all game modes successfully (exit status 0).

## Accessibility
- **Contrast**: High contrast dark theme with WCAG AA compliant text/background ratios.
- **Focus**: Clear visual feedback states for buttons and active items.
- **Reduced Motion**: Immediate response transitions (`dur-fast`) adhering to clean performance standards.

## Unverified
- Real physical phone hardware touch testing (validated via CSS/HTML viewport simulation).

**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.