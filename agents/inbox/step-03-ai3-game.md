# AI Team · Round 9 · Step 4/9 · AI-3 Gameplay Engineer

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
94eeca4 AI bridge: team loop output
c2642c3 AI bridge: team loop output
f6f8bf3 AI bridge: team loop output
fa291a5 AI bridge: team loop output
bc3c473 AI bridge: team loop output
- Working tree changes:
?? agents/work/round-9/02-ai2-bug.md
?? blockman/ai2-scan.js
- Seed task from user: Round 9: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-9/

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
./blockman/ai2-scan.js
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
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 9 (auto)

## Goal

Round 9: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Main game directory.
    - `*.html`: Entry points (index, bedwars, parkour, tnt-tag, games).
    - `engine/`: Core logic and loaders.
    - `gui/`: UI assets and layouts.
    - `textures/`, `items/`, `sky/`, `sounds/`: Game assets.
    - `blockman-go-map-template/`: Map development files.

# Hotspots
- `blockman/bedwars.html`: Complex logic with multiple script dependencies and cross-references.
- `blockman/index.html`: Main entry point, handles global state and navigation.
- `blockman/blockman-go-map-template/`: Contains legacy/unresolved TODOs in `.bts` files.

# Tickets
- [P1] `blockman/bedwars.html`: Inconsistent navigation logic (uses `location.reload()` for file protocol vs `location.href` for others) → `blockman/bedwars.html:105,106` → owner AI-3
- [P2] `blockman/blockman-go-map-template/`: Stale TODOs in `.bts` files suggest incomplete features → `blockman/blockman-go-map-template/plugin/myplugin/entity/player1/triggers.bts` → owner AI-3
- [P2] `blockman/`: Inconsistent asset path usage (some relative `./`, some absolute) → `blockman/` → owner AI-5

# Size snapshot
1. `blockman/blockman-go-map-template/` (30M)
2. `blockman/gui/` (23M)
3. `blockman/textures/` (5.5M)
4. `blockman/sky/` (4.2M)
5. `blockman/engine/` (2.1M)

*Note: Total size is well within the 100MB limit.*


### AI-2 Bug Hunter

The bug hunter scan is complete. I have identified several issues, including syntax errors and missing assets.

## Bug Reports

### 1. Duplicate Identifier 'Feel'
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html:336` and `blockman/bedwars.html:1644`
- **Repro**: Open `blockman/bedwars.html` in a browser or run `node` on the script blocks.
- **Expected**: `Feel` should be defined once.
- **Actual**: `Identifier 'Feel' has already been declared` error, which may prevent audio/haptic feedback from initializing correctly.
- **Confidence**: High

### 2. Missing Asset References
- **Severity**: P2
- **Owner**: AI-5
- **Where**: `blockman/index.html` and `blockman/parkour.html`
- **Repro**: Run `node blockman/ai2-scan.js`.
- **Expected**: All referenced assets should exist.
- **Actual**:
    - `blockman/index.html` references `/players.json` and `/blocks.json` as root-relative paths, but they are not at the root.
    - `blockman/parkour.html` references `cubemap_0.png` through `cubemap_5.png` without the `parkour/` directory prefix.
- **Confidence**: High

## Checks
- `node blockman/ai2-scan.js`
    - Output:
        ```
        [404 Asset Reference] blockman/index.html: /players.json -> ./players.json
        [404 Asset Reference] blockman/index.html: /blocks.json -> ./blocks.json
        [Syntax Error] blockman/bedwars.html (script #5): Identifier 'Feel' has already been declared
        [404 Asset Reference] blockman/parkour.html: cubemap_1.png -> blockman/cubemap_1.png
        ...
        ```

## Notes
- The `Feel` duplicate declaration is likely a result of a partial merge or copy-paste error in `bedwars.html`.
- The missing assets in `index.html` and `parkour.html` are path resolution issues that should be straightforward for AI-5 to fix.

---
Reply only with your role output in Markdown. Be concise and concrete.