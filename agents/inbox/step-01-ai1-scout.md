# AI Team · Round 36 · Step 2/9 · AI-1 Scout — Repo Cartographer

Owner: **Agent 1**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-1 — Scout (Repo Cartographer)

Read the repo like a map-maker. Do not edit code. Your job is to tell the rest
of the team where things are and what looks wrong.

## Sources

- Local clone of the GitHub repo (same files as `origin`).
- `git log --oneline -10`, `git status --short`, `git diff --stat`.
- `CHANGELOG.md`, `docs/blockman-go-plan.md`, `DESIGN.md`.

## Tasks

1. List entry points (`blockman/*.html`), shared folders (`textures/`,
   `items/`, `sky/`, `sounds/`, `gui/`), and their sizes.
2. Note recent changes and any uncommitted work.
3. Find stale/broken references: missing assets, dead links in `games.html`,
   old paths, duplicate files.
4. Open tickets for the team. Max 5. Format:
   `[P0-P2] <area>: <problem> → <file:line> → owner AI-x`.

## Output

- `Repo map` — short tree with 1-line purpose.
- `Hotspots` — files most likely to break.
- `Tickets` — the formatted list.
- `Size snapshot` — top folders by MB.


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
04cfad6 AI bridge: team loop output
f9e6c7e AI bridge: team loop output
fb449fa AI bridge: team loop output
96911ff AI bridge: team loop output
2a36683 AI bridge: team loop output
- Working tree changes:
M CHANGELOG.md
 M agents/inbox/README.md
 D agents/inbox/step-07-ai7-release.md
 M agents/state.json
 M blockman/ai7-outbox-reply.md
 M blockman/ai7-report.md
 M docs/blockman-go-plan.md
?? agents/inbox/step-00-boss-brief.md
?? agents/work/round-35/07-ai7-release.md
?? agents/work/round-35/08-boss-review.md
?? agents/work/round-35/08-boss-review.prompt.md
?? agents/work/round-35/summary.md
?? agents/work/round-36/
?? blockman/ai7-commit-message.txt
?? blockman/ai7-pr-text.md
?? blockman/ai7-staged-files.md
?? blockman/update_changelog.js
- Seed task from user: Round 36: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-36/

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
./blockman/ai7-commit-message.txt
./blockman/ai7-outbox-reply-copy.md
./blockman/ai7-outbox-reply.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 36 (auto)

## Goal

Round 36: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

---
Reply only with your role output in Markdown. Be concise and concrete.