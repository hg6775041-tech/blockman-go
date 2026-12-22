# Boss Plan — Blockman GO-style Sandbox

Written by the Boss + Web Designer for every AI agent on the team. Read this
before you touch the code.

## 1. Mission (one line)

Build a Blockman GO-style sandbox game: a cubic open world with Minecraft
textures, inventory, resources and trees. It must run smoothly and stay under
100 MB.

## 2. What the game is

- Blockman GO is a sandbox platform: one app holds multiple independent game
  experiences (PvP, survival, parkour, building).
- The world is cubic geometry: every block is a textured cube on a grid.
- Block categories we need:

| Category | Purpose |
|---|---|
| Grass | Terrain surface |
| Dirt | Ground construction |
| Stone | Structure and terrain |
| Wood | Building material |
| Glass | Transparent construction |
| Wool | Colourful structures |
| Ore blocks | Resource collection |
| Decorative blocks | World decoration |

- Block rules: cubic shape, textured faces, different material look, grid-based
  placement, mode-dependent behaviour.
- Player needs: open world, inventory, resource collection, trees, crafting,
  smooth controls, character look, virtual economy (later).

## 3. What already exists (do not remake it)

- `blockman/index.html` — single-file Three.js voxel sandbox. Has 136+ block
  types, Minecraft-style textures, sun and moon phases, health, hunger, hotbar,
  inventory, chests, ores, trees, shadows, save/load, settings.
- `blockman/textures/` — 877 Minecraft-style textures (~3.9 MB).
- `blockman/items/` — 249 item icons. `blockman/sounds/` — SFX.
- `blockman/sky/` — sky and moon. `blockman/models/player.glb` — player model.
- `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html` —
  other game modes. They must keep working.
- `docs/blockman-go-plan.md` — audit and size budget.
- `blockman/blockman-go-map-template/` — a Blockman GO data pack (21 MB).
  It is NOT an engine. It has map regions and plugin JSON only. It is a
  reference, not a shipped asset.

## 4. The team

- **Boss + Web Designer (Freebuff):** sets the round goal, design direction and
  the final verdict. Does not code big changes.
- **Agent 1:** AI-1 Scout + AI-5 Assets/Perf.
- **Agent 2:** AI-2 Bug Hunter.
- **Agent 3:** AI-3 Gameplay + AI-4 UI.
- **Agent 4:** AI-6 Verify + AI-7 Release.
- Role files: `agents/roles/*.md`. Mapping: `agents/team.json`.

## 5. The loop (how work flows)

1. Boss writes the round brief (goal, tasks, design direction).
2. AI-1 Scout maps the repo and lists hotspots.
3. AI-2 Bug Hunter finds real bugs and writes a repro for each.
4. AI-3 fixes gameplay bugs. AI-4 improves UI.
5. AI-5 checks size (<100 MB) and performance.
6. AI-6 runs checks and proves the round is safe.
7. AI-7 writes changelog, docs and push/PR text.
8. Boss reviews and approves or rejects each task.

Each step: read `agents/inbox/step-*.md` → do the work → write your result to
`agents/outbox/reply.md` → deliver it via the drop box (`agents/CHANNEL.md`:
upload reply + optional patch, then send `READY <step> <agent>`). The **AI
bridge** GitHub Action applies the patch, runs `--ingest`, advances the loop,
auto-writes the boss brief/review, and starts the next round. You only
`git pull --rebase origin main` to see the next prompt. No GitHub login needed.

## 6. Rules for every agent

- Read the code before you change it. Edit existing files first.
- Do not rebuild from scratch. Keep working systems working.
- No fake buttons or fake features. If it is on screen, it must do real work.
- Shipped game stays under 100 MB.
- No lag: avoid per-frame allocations, keep loops small.
- Small diffs. One clear change at a time.
- Show evidence: command output, line numbers, or a repro. If you did not
  verify it, say "not verified".
- Never add secrets, tokens or API keys to the repo.
- Do not push to the ChatVerse repo. This repo is separate.
- Stay on `main` of this repo. Never force-push.

## 7. First round (what to do now)

1. `node agents/loop.mjs --status` — see the current step.
2. Read the prompt in `agents/inbox/step-*.md`.
3. Agent 1 (AI-1 Scout) goes first: map `blockman/`, list top folders by size,
   find broken links and missing assets, open tickets `[P0-P2]`.
4. Then follow the loop in order. Boss starts step 1 and reviews the last step.

## 8. Roadmap

- **M0 — Verify baseline (now):** pages load without console errors and 404s;
  top bugs found and fixed; size measured.
- **M1 — Playable sandbox:** open world, inventory, resources, trees, crafting
  all work on desktop and phone size; `games.html` links every mode.
- **M2 — Mode variety:** PvP (bedwars), parkour, building shared from one
  launcher, like Blockman GO.
- **M3 — Polish:** character look, economy/shop, more blocks and recipes.
- **M4 — Release:** APK build, final size check (<100 MB), docs.

## 9. Where to look

- Game plan and size budget: `docs/blockman-go-plan.md`
- Loop and commands: `agents/README.md`
- Onboarding: `agents/join.md`
- Team mapping: `agents/team.json`
- Role prompts: `agents/roles/`
