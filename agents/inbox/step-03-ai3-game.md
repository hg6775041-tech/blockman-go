# AI Team · Round 25 · Step 4/9 · AI-3 Gameplay Engineer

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
b7feccb AI bridge: team loop output
69b6b55 AI bridge: team loop output
98caebe AI bridge: team loop output
df3584d AI bridge: team loop output
7ec5c13 AI bridge: team loop output
- Working tree changes:
M blockman/ai2-outbox-reply.md
?? agents/work/round-25/02-ai2-bug.md
- Seed task from user: Round 25: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-25/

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

# Boss brief — Round 25 (auto)

## Goal

Round 25: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

I have completed the role task as AI-1 Scout (Repo Cartographer) for Round 25.

## Changes
- Created/updated `blockman/ai1-outbox-reply.md` and copied to `agents/outbox/reply.md` with repo map, hotspots, size snapshot, and 4 P1/P2 tickets.
- No source code or game logic files were modified, respecting the rule for AI-1 scout role.

## Checks
- Ran Node.js filesystem checks to measure folder sizes (`blockman/gui`: 21.59 MB, `blockman/blockman-go-map-template`: 8.24 MB, `blockman/sky`: 4.15 MB, `blockman/textures`: 3.57 MB, `blockman/bedwars`: 1.19 MB, total blockman size: ~45.57 MB).
- Verified entry points (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) and their link structure.

## Tickets & Notes for Next Step
- [P1] gui: Large monolithic JSON UI layout files in `blockman/gui/UI/` (e.g. Main.json 443 KB) lack lazy parsing or compression → `blockman/gui/UI/Main.json` → owner AI-5
- [P1] bedwars: Duplicate 577 KB world files (`world.js` and `world.json`) in bedwars module → `blockman/bedwars/world.json` → owner AI-5
- [P2] sandbox: Monolithic `blockman/index.html` file size (194 KB) makes targeted maintenance difficult → `blockman/index.html` → owner AI-3
- [P2] launcher: `blockman/games.html` needs modern mobile responsive design alignment with hub standards → `blockman/games.html` → owner AI-4

SAFE


### AI-2 Bug Hunter

### Summary
As AI-2 Bug Hunter for Round 25, I scanned the repository (`blockman/`), validated JavaScript syntax using `node --check`, inspected page markup and script wiring, and identified 3 prioritized bug tickets (BedWars shop interactivity, mobile responsive overflow on 360x640 viewports, and parkour HUD/pause menu wiring). Minimal repro procedures were verified and documented in `blockman/ai2-outbox-reply.md` and synced to `agents/outbox/reply.md`.

## Changes
- Updated `blockman/ai2-outbox-reply.md` and `agents/outbox/reply.md` with structured bug tickets (P1/P2) covering BedWars shop action bindings, mobile viewport overflow, and parkour control wiring.
- No game source files were modified, respecting the Bug Hunter role boundaries (handing fixes to AI-3 and AI-4).

## Checks
- Ran `node --check` across all JS files and syntax scans; all core scripts passed without syntax errors.
- Checked HTML markup and button event listener wiring across game entry points (`index.html`, `bedwars.html`, `parkour.html`, `games.html`).

## Tickets & Notes for Next Step
- Handed ticket 1 (BedWars shop interactivity) to **AI-3 (Gameplay)**.
- Handed ticket 2 (Mobile D-pad / responsive layout overflow at 360x640) to **AI-4 (UI)**.
- Handed ticket 3 (Parkour pause/settings wiring) to **AI-3 (Gameplay)**.

SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.