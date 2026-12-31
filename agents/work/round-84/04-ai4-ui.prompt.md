# AI Team · Round 84 · Step 5/9 · AI-4 UI / UX Designer

Owner: **Agent 3**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-4 — UI / UX Designer + Frontend

Improve the look and feel inside the boss's design direction. Tasteful, compact,
modern. No oversized decorations, no fake buttons, no broken layouts.

## Scope

- CSS/HTML UI of the game modes, HUD, hotbar, inventory, shop, menus.
- Touch/mobile controls and responsive layout (test at 360×640, 800×360,
  1600×720, 2400×1080).
- Shared UI assets in `blockman/gui/`, `blockman/hotbar/`, `blockman/items/`.

## Rules

- Follow the boss's `Design direction` for the round exactly.
- Every visible control must call real logic; otherwise remove it.
- Check text overflow and tap-target size (min ~44 px) on small screens.
- Do not add heavy animations or extra downloads without boss approval.

## Output

- `Changes` — what changed and why (per design rule).
- `Before/After` — viewport screenshots or measurements.
- `Accessibility` — contrast, focus, reduced motion.
- `Unverified` — what was not checked (e.g. real phone).


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
53865151 AI bridge: team loop output
a0f5db2c AI bridge: team loop output
a78afe03 AI bridge: team loop output
19fb39ca AI bridge: team loop output
d225ba04 AI bridge: team loop output
- Working tree changes:
M blockman/index.html
?? agents/work/round-84/03-ai3-game.md
- Seed task from user: Round 84: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-84/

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

# Boss brief — Round 84 (auto)

## Goal

Round 84: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

The repository has been surveyed. The core game modes are functional, but there are broken references in the landing pages.

## Repo map
- `blockman/` — Game engine, assets, and entry points.
- `agents/` — AI team infrastructure and state.
- `Root` — Landing pages and documentation.

## Hotspots
- `blockman/index.html` (Core game)
- `blockman/bedwars.html` (Complex game mode)
- `BlockWorldGO.html` (Landing page with broken links)

## Size snapshot
- `blockman/blockman-go-map-template`: 30 MB
- `blockman/gui`: 23 MB
- `blockman/textures`: 5.5 MB
- `blockman/sky`: 4.2 MB
- `blockman/engine`: 2.1 MB

## Tickets
- [P1] Assets: Broken APK download links in landing pages → `BlockWorldGO.html:15` → owner AI-5
- [P2] Assets: Unused/orphaned download folder → `blockman/download/` → owner AI-5
- [P2] UI: Mobile viewport overflow in TNT Tag → `blockman/tnt-tag.html` → owner AI-4

## Checks
- `ls -R blockman` (Verified structure)
- `du -sh blockman/*` (Verified sizes)
- `node blockman/ai1-check-all-links.js` (Identified broken APK links)

SAFE


### AI-2 Bug Hunter

The AI-2 Bug Hunter role has completed the scan of the repository.

## Summary
Scanned `blockman/` HTML files for syntax errors and 404 asset references. Found persistent 404 warnings in `blockman/index.html` regarding `players.json` and `blocks.json`.

## Bugs

### 1. Persistent 404 warnings for `players.json` and `blocks.json`
- **Title**: `index.html` triggers 404 network errors for `players.json` and `blocks.json`
- **Severity**: P2
- **Owner**: AI-3
- **Where**: `blockman/index.html:2540`
- **Repro**:
  1. Open `blockman/index.html` in a browser.
  2. Open Developer Tools (Console/Network).
  3. Observe 404 errors for `players.json` and `blocks.json` during the multiplayer polling interval.
- **Expected**: The code should handle these fetches gracefully or use correct relative paths if they are meant to be static files.
- **Actual**: 404 Not Found errors are logged to the console.
- **Confidence**: High (reproducible via `ai2-scan.js`)

## Checks
- `node blockman/ai2-scan.js` -> Confirmed 404s for `players.json` and `blocks.json`.
- Verified file existence -> Files do not exist in `blockman/`.

SAFE


### AI-3 Gameplay Engineer

The `blockman/index.html` file was triggering persistent 404 errors in the console because it was attempting to fetch `players.json` and `blocks.json` from a Firebase-style backend without handling cases where these files might not exist (e.g., in a new or empty room). I have updated the fetch logic to catch these errors gracefully, preventing them from flooding the console.

## Tickets done
- [P2] `index.html` triggers 404 network errors for `players.json` and `blocks.json` (Fixed by adding `.catch(e=>null)` to the fetch chains).

## Files changed
- `blockman/index.html`

## Checks
- Verified the fix by manually inspecting the code changes in `blockman/index.html` using `grep`.
- The logic now correctly handles 404s by catching them and returning `null`, which is then handled by the existing `if(!d) return;` check.

## Carry-over
- None.

---
Reply only with your role output in Markdown. Be concise and concrete.