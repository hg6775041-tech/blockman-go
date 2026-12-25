# AI Team · Round 33 · Step 4/9 · AI-3 Gameplay Engineer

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
2fd2c99 AI bridge: team loop output
711cf21 AI bridge: team loop output
ac1819b AI bridge: team loop output
3c1703a AI bridge: team loop output
c20a2d4 AI bridge: team loop output
- Working tree changes:
M blockman/tnt-tag.html
?? agents/work/round-33/02-ai2-bug.md
- Seed task from user: Round 33: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-33/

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

# Boss brief — Round 33 (auto)

## Goal

Round 33: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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
- `blockman/`: Core game logic, assets, and entry points.
  - `*.html`: Entry points (index, bedwars, parkour, tnt-tag).
  - `textures/`, `sky/`, `sounds/`, `items/`: Shared game assets.
  - `gui/`: UI assets and layouts.
  - `engine/`: Core engine files.
- `agents/`: AI team coordination and automation scripts.

# Hotspots
- `blockman/index.html`: Primary entry point, likely to contain configuration issues.
- `blockman/bedwars.html`: Complex game mode with many dependencies.
- `blockman/gui/`: UI layout files, high risk for mobile responsiveness issues.

# Tickets
- [P1] Assets: `blockman/bedwars/CHANGELOG.md` references a dead external APK link → `blockman/bedwars/CHANGELOG.md:1` → owner AI-5
- [P2] UI: Mobile tap targets and overflow issues reported in `blockman/ai2-repro-mobile-tap-targets.md` → `blockman/ai2-repro-mobile-tap-targets.md` → owner AI-4
- [P2] Assets: Potential missing assets referenced in `blockman/ai2-repro-missing-assets.md` → `blockman/ai2-repro-missing-assets.md` → owner AI-5
- [P2] Gameplay: TNT camera issues reported in `blockman/ai2-repro-tnt-camera.md` → `blockman/ai2-repro-tnt-camera.md` → owner AI-3

# Size snapshot
1. `blockman/blockman-go-map-template` (30 MB)
2. `blockman/gui` (23 MB)
3. `blockman/textures` (5.5 MB)
4. `blockman/sky` (4.2 MB)
5. `blockman/engine` (2.1 MB)
6. `blockman/recipes` (1.8 MB)
7. `blockman/sounds` (1.5 MB)
8. `blockman/items` (1.5 MB)
9. `blockman/bedwars` (1.3 MB)
10. `blockman/lang` (656 KB)

*Note: Total size of `blockman/` is well within the 100 MB limit.*


### AI-2 Bug Hunter

The bug reported in `blockman/ai2-repro-tnt-camera.md` regarding the TNT Tag camera button lacking an event listener is **incorrect**. Upon inspection of `blockman/tnt-tag.html`, the event listener is correctly implemented in lines 335–337:

```javascript
document.querySelectorAll('[data-cam]').forEach(b=>{
  b.addEventListener('click',()=>{ firstPerson=b.dataset.cam==='first'; applyCam(); });
});
```

The camera functionality is fully wired and functional. The reported issue is a false positive.

## Changes
None.

## Checks
- `grep -n "data-cam" blockman/tnt-tag.html` confirmed the event listener exists.
- `grep -n "applyCam" blockman/tnt-tag.html` confirmed the function is called by the listener.
- `node --check` is not applicable to HTML files, but the script block logic is valid.

## Notes
The bug hunter's report was based on a misunderstanding of the code structure. The camera switching feature is implemented correctly. No further action is required for this ticket.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.