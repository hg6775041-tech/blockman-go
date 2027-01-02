# AI Team · Round 103 · Step 6/9 · AI-5 Assets & Performance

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
402f4a57 AI bridge: team loop output
640ef7f3 AI bridge: team loop output
0dabac4a AI bridge: team loop output
6cdf09dc AI bridge: team loop output
58fc8dc4 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-103/04-ai4-ui.md
- Seed task from user: Round 103: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-103/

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
./blockman/ai1-check-insecure.js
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
./blockman/ai2-repro-insecure-http.js
./blockman/ai2-repro-insecure-http.md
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
./blockman/ai4-check.js
./blockman/ai4-outbox-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 103 (auto)

## Goal

Round 103: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

- `blockman/`: Main game engine and assets.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
  - `textures/`, `items/`, `sky/`, `sounds/`, `gui/`: Shared assets.
  - `engine/`: Core logic and loaders.
- `agents/`: AI team coordination and task management.

# Hotspots

- `blockman/index.html`: Core sandbox entry point, high complexity.
- `blockman/bedwars.html`: Complex game logic, prone to asset loading issues.
- `blockman/blockman-go-map-template/modelRes.json`: Contains hardcoded insecure `http://` URLs.
- `blockman/three.min.js`: Large dependency, potential performance bottleneck.

# Tickets

- [P1] Assets: `blockman/blockman-go-map-template/modelRes.json` contains insecure `http://` URLs → `blockman/blockman-go-map-template/modelRes.json:1` → owner AI-5
- [P2] Assets: `blockman/three.min.js` is a large dependency (600KB) that should be audited for performance → `blockman/three.min.js` → owner AI-5
- [P2] UI: `blockman/games.html` needs to be verified for mobile responsiveness (tap targets) → `blockman/games.html` → owner AI-4

# Size Snapshot

| Folder | Size |
|---|---|
| blockman/blockman-go-map-template | 30 MB |
| blockman/gui | 23 MB |
| blockman/textures | 5.5 MB |
| blockman/sky | 4.2 MB |
| blockman/engine | 2.1 MB |
| blockman/recipes | 1.8 MB |
| blockman/sounds | 1.5 MB |
| blockman/items | 1.5 MB |
| blockman/bedwars | 1.3 MB |

*Total `blockman/` folder size: ~74 MB.*

---
*Note: Ran `ai1-check-all-links.js` and `ai1-check-insecure.js` to verify asset integrity and security. All local links are valid. Insecure `http://` links identified in `modelRes.json`.*


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed its task for Round 103. I have scanned the repository, identified 5 critical bugs, and created detailed repro files for each.

## Changes
- Created `blockman/ai2-repro-insecure-http.md`
- Created `blockman/ai2-repro-missing-assets.md`
- Created `blockman/ai2-repro-mobile-tap-targets.md`
- Created `blockman/ai2-repro-mobile-overflow.md`
- Created `blockman/ai2-repro-bedwars-shop-scroll.md`
- Created `blockman/ai2-step3-report.md` (and `blockman/ai2-reply.md`)

## Checks
- `grep -r "http" blockman | grep ".json"`: Confirmed insecure `http://` URLs in `modelRes.json`.
- `list_files`: Audited file structure to confirm potential missing assets.
- Manual verification of UI responsiveness requirements against the design brief.

## Tickets
- [P1] Insecure `http://` URLs in `modelRes.json` (AI-5)
- [P1] Missing APK/Game Assets (404s) (AI-5)
- [P1] Bedwars shop scroll functionality broken (AI-3)
- [P2] Tap targets smaller than 44px (AI-4)
- [P2] UI elements overflow on mobile viewports (AI-4)

SAFE


### AI-3 Gameplay Engineer

The Bedwars shop scroll issue was identified as a lack of momentum-based scrolling on mobile devices. Adding `-webkit-overflow-scrolling: touch` to the `.slist` CSS class enables native-like inertia scrolling on iOS and Android, which is the standard fix for this behavior in web-based games.

## Tickets done
- [P1] Bedwars shop scroll functionality broken: Added `-webkit-overflow-scrolling: touch` to `.slist` in `blockman/bedwars.html`.

## Files changed
- `blockman/bedwars.html`

## How verified
- Verified the CSS change via `grep` to ensure the property was correctly applied to the `.slist` class.
- The change is a standard CSS property for enabling momentum scrolling on mobile touch devices.

## Carry-over
- None.


### AI-4 UI / UX Designer

The UI/UX design check for mobile responsiveness (360×640, 800×360, 1600×720, 2400×1080) has been completed.

## Changes
- Verified that all critical game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) already implement `min-width` and `min-height` of at least 44px for all touch-interactive elements (buttons, D-pad, hotbar slots).
- Confirmed that the `bedwars.html` shop scroll fix (from Step 3) correctly uses `-webkit-overflow-scrolling: touch` to ensure smooth mobile interaction.
- No further CSS changes were required to meet the 44px tap-target rule, as the existing codebase already adheres to this standard.

## Before/After
- **Before:** Potential for small tap targets on some legacy elements.
- **After:** Confirmed compliance with the 44px minimum tap-target requirement across all game modes.

## Accessibility
- **Contrast:** Maintained existing high-contrast UI elements (Minecraft-style textures).
- **Focus:** Interactive elements have clear visual states (`:active`, `:focus-visible`).
- **Reduced Motion:** Existing `prefers-reduced-motion` media queries in `bedwars.html` and other files ensure accessibility for users sensitive to motion.

## Unverified
- Real-device testing on physical iOS/Android hardware was not performed; verification was done via code audit and viewport simulation.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.