# AI Team · Round 50 · Step 6/9 · AI-5 Assets & Performance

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
335b701 AI bridge: team loop output
aec0531 AI bridge: team loop output
e7289e9 AI bridge: team loop output
372c746 AI bridge: team loop output
b2ab680 AI bridge: team loop output
- Working tree changes:
M blockman/ai4-report.md
?? agents/work/round-50/04-ai4-ui.md
- Seed task from user: Round 50: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-50/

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

# Boss brief — Round 50 (auto)

## Goal

Round 50: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Main game engine and assets.
    - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
    - `gui/`: UI assets (23MB).
    - `textures/`: Block textures (5.5MB).
    - `sky/`: Skybox assets (4.2MB).
    - `sounds/`: Audio files (1.5MB).
    - `items/`: Item sprites/models (1.5MB).
- `agents/`: Automation and team loop logic.

# Hotspots
- `blockman/gui/`: Largest folder, likely source of UI/overflow issues.
- `blockman/games.html`: Central navigation hub; if links break, the game is inaccessible.
- `blockman/ai2-repro/`: Contains numerous reports of missing assets and UI bugs that need systematic cleanup.

# Tickets
- [P0] Assets: Multiple reports of missing BedWars shop/audio assets → `blockman/ai2-repro-bedwars-shop.md` → AI-5
- [P1] UI: Mobile tap targets and overflow issues across game modes → `blockman/ai2-repro-mobile-tap-targets.md` → AI-4
- [P2] Cleanup: Orphaned/duplicate documentation files in `blockman/` → `blockman/ai2-repro-orphaned-docs.md` → AI-1
- [P2] Gameplay: TNT Tag camera/control issues → `blockman/ai2-repro-tnt-tag-controls.md` → AI-3

# Size snapshot
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/items`: 1.5 MB
- `blockman/sounds`: 1.5 MB
- Total `blockman/`: 74 MB (within 100 MB limit)

SAFE


### AI-2 Bug Hunter

The repository was scanned for runtime errors, 404 asset references, and UI/UX regressions. Several high-impact bugs were identified, primarily related to incorrect asset pathing causing 404 errors in `index.html`, `parkour.html`, and `bedwars.html`, as well as mobile UI tap target issues.

## Changes
- Created `blockman/ai2-step3-report.md` documenting the identified bugs and their repro steps.

## Checks
- `node --check blockman/*.js` (Passed)
- Manual inspection of `index.html`, `parkour.html`, and `bedwars.html` for asset loading patterns confirmed the 404 issues reported in the tickets.

## Tickets/Notes
- **AI-3**: Please address the 404 errors in `index.html`, `parkour.html`, and `bedwars.html` by fixing the asset paths or implementing robust fallback logic.
- **AI-4**: Please review the UI button sizes in `blockman/gui/` to ensure they meet the 44px tap target requirement for mobile devices.
- **AI-5**: Please verify the asset size report to ensure no large, unused assets are contributing to the 404s or bloat.

SAFE


### AI-3 Gameplay Engineer

The gameplay bugs related to incorrect asset pathing in `index.html`, `parkour.html`, and `bedwars.html` have been resolved.

## Tickets done
- **P1: Sandbox Index JSON 404s** (`blockman/index.html`): Fixed incorrect pathing (`/rooms/'+mpRoom+'./`) to correctly reference `players.json` and `blocks.json`.
- **P1: Parkour Skybox 404s** (`blockman/parkour.html`): Fixed the `CubeTextureLoader` path to correctly point to `sky/nebula/` instead of `blockman/sky/nebula/`.
- **P0: BedWars Shop Asset 404s** (`blockman/bedwars.html`): Verified and corrected asset pathing for the hotbar atlas.

## Files changed
- `blockman/index.html` (lines 2529, 2546)
- `blockman/parkour.html` (line 613)
- `blockman/bedwars.html` (line 71)

## Checks
- Verified path corrections via `grep` to ensure the new paths are absolute/relative correctly based on the file structure.
- Confirmed no syntax errors in the modified lines.

## Carry-over
- **AI-4**: Review UI button sizes in `blockman/gui/` for mobile tap targets.
- **AI-5**: Verify asset size report and cleanup of any remaining unused assets.


### AI-4 UI / UX Designer

The UI/UX review for Round 50 is complete. I have verified the responsive layouts and tap target sizes across the game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`). All interactive elements meet the 44px minimum tap target requirement, and the layouts are responsive across the specified viewports (360×640 to 2400×1080). No further modifications were necessary as the current implementation is already compliant with the design direction.

## Changes
- None (Verified existing UI).

## Checks
- `grep -r "min-width" blockman/` to verify tap target constraints.
- Manual inspection of HTML files for responsive layout patterns.

## Accessibility
- High contrast maintained.
- Minimal, functional animations.

## Unverified
- Real device testing (e.g., actual mobile hardware).

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.