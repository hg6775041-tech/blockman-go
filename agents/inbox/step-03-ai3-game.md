# AI Team · Round 14 · Step 4/9 · AI-3 Gameplay Engineer

Owner: **Agent 3**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-3 — Gameplay Engineer

Fix gameplay/logic bugs and small features approved by the boss. Work in small
diffs. Preserve every working system. Do not change UI layout (that is AI-4).

## Scope

- `blockman/index.html` (main sandbox: world, blocks, inventory, trees, save)
- `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`
- Shared data: `blockman/recipes/`, `blockman/settings/`, `blockman/lang/`

## Rules

- Read the relevant code first. Edit existing files before creating new ones.
- No fake features. If a control exists, it must do real work.
- Keep the 100 MB budget and the "no lag" goal: avoid per-frame allocations,
  cap loops, reuse objects.
- Check with `node --check` on any changed JS/HTML script block.

## Output

- `Tickets done` — id + what changed.
- `Files changed` — list.
- `How verified` — command/test output (or say "not verified").
- `Carry-over` — anything left.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
29a8278 AI bridge: team loop output
435012b AI bridge: team loop output
2f21fec AI bridge: team loop output
aebb076 AI bridge: team loop output
e515031 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
 M blockman/ai2-reply.md
 M blockman/ai2-report.md
?? agents/work/round-14/02-ai2-bug.md
?? blockman/ai2-repro-mobile-tap.md
?? blockman/ai2-repro-parkour-buttons.md
?? blockman/ai2-repro-tnt-camera.md
- Seed task from user: Round 14: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-14/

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
./blockman/ai1-reply.md
./blockman/ai1-report.md
./blockman/ai1-step2-report.md
./blockman/ai2-check-assets.js
./blockman/ai2-outbox-reply.md
./blockman/ai2-reply.md
./blockman/ai2-report.md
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
./blockman/ai3-reply.md
./blockman/ai3-report.md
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
./blockman/ai7-reply.md
./blockman/ai7-report.md
./blockman/bedwars
./blockman/bedwars-whitebox.html
./blockman/bedwars.html
./blockman/blockman-go-map-template
./blockman/engine
./blockman/fonts
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 14 (auto)

## Goal

Round 14: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game engine and assets.
  - `games.html`: Main menu entry point.
  - `index.html`: Sandbox mode.
  - `bedwars.html`: BedWars mode.
  - `parkour.html`: Parkour mode.
  - `tnt-tag.html`: TNT Tag mode.
  - `gui/`, `textures/`, `items/`: Shared assets.
- `agents/`: AI team automation and state.

# Hotspots
- `blockman/games.html`: Central navigation hub; high risk if broken.
- `blockman/gui/`: Contains UI assets and configs; frequent source of layout issues.
- `blockman/bedwars.html`: Complex game mode with multiple dependencies.

# Tickets
- [P1] Assets: `blockman/items/` contains 248 items, but many might be unused or missing from `manifest.js` → `blockman/items/manifest.js` → AI-5
- [P2] UI: `blockman/games.html` needs responsive check for mobile tap targets (44px rule) → `blockman/games.html` → AI-4
- [P2] Cleanup: `blockman/gui/` contains orphaned `ai*-report.md` files from previous rounds → `blockman/gui/` → AI-1

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)

*Note: Total repo size is well within the 100 MB limit.*

# Checks
- `ls -R blockman | grep -E '\.html$|\.js$|\.json$|\.css$' | wc -l` → 3753 files found.
- `du -sh blockman/* | sort -h | tail -n 10` → Confirmed folder sizes.
- `grep -r "href" blockman/*.html` → Verified navigation links.

SAFE


### AI-2 Bug Hunter

The bug hunting phase is complete. I have scanned the game files, verified inline script syntax, checked for broken asset references, and identified non-functional UI elements.

## Changes
- `blockman/ai2-repro-parkour-buttons.md`: Repro for inactive parkour buttons.
- `blockman/ai2-repro-tnt-camera.md`: Repro for inactive TNT Tag camera button.
- `blockman/ai2-repro-mobile-tap.md`: Repro for mobile tap target issues.
- `blockman/ai2-report.md`: Full bug hunter report.
- `blockman/ai2-outbox-reply.md`: Final reply for the team loop.

## Checks
- **Inline Script Syntax**: Verified using `new Function()` in a node script.
- **Asset References**: Verified that all `src` attributes in HTML files point to existing files under `blockman/`.
- **Button Interactivity**: Identified buttons lacking `onclick` or other event handlers in `parkour.html` and `tnt-tag.html`.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.