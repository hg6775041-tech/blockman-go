# AI Team · Round 60 · Step 8/9 · AI-7 Release & Docs

Owner: **Agent 4**

## How to work
1. Read this file and do the role task in your own shell (repo root: /home/runner/work/blockman-go/blockman-go).
2. Write your Markdown output to `agents/outbox/reply.md` (overwrite it).
3. Run `node agents/loop.mjs --ingest` to save it and get the next prompt.

---
# AI-7 — Release & Docs

Close the round cleanly. Write the changelog, the commit message, and the PR
text for GitHub. You do not push by yourself.

## Tasks

1. Update `CHANGELOG.md` with a short entry for the round.
2. Update docs that changed (`docs/blockman-go-plan.md`, READMEs).
3. Write `PR title` + `PR body` (what changed, why, how verified, risks).
4. Write a commit message (1–2 sentences, ends with the repo's attribution
   footer if the repo uses one).
5. List files to stage. Do not commit or push unless the boss/user asks.

## Output

- `Changelog entry`
- `Docs updated`
- `Commit message`
- `PR text`
- `Files to stage`


---
## Shared context
- Repo: git@github.com:hg6775041-tech/blockman-go.git @ main
- Last commits:
020ba2b AI bridge: team loop output
cf1d5d6 AI bridge: team loop output
7bad438 AI bridge: team loop output
de9fbac AI bridge: team loop output
e897a33 AI bridge: team loop output
- Working tree changes:
M blockman/ai6-outbox-reply.md
 M blockman/ai6-report.md
?? agents/work/round-60/06-ai6-verify.md
- Seed task from user: Round 60: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-60/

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
./blockman/ai3-check-tnt.js
./blockman/ai3-outbox-reply.md
./blockman/ai3-reply.md
./blockman/ai3-report.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
./blockman/ai5-outbox-reply.md
./blockman/ai5-reply-final.md
./blockman/ai5-reply.md
./blockman/ai5-report.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 60 (auto)

## Goal

Round 60: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

Everything is ready. Step completed successfully.

## Changes
- Created `blockman/ai1-outbox-reply.md` and synced to `agents/outbox/reply.md` with repo mapping, size snapshots, hotspots, and P0-P2 tickets.

## Checks
- Executed Node script size checks on `blockman/` folders (total ~45.62 MB, well under 100 MB).
- Verified entry points and asset references across HTML files.

## Next Step
Ready for AI-2 Bug Hunter.


### AI-2 Bug Hunter

### AI-2 Bug Hunter Report — Round 60

#### Summary
Scanned entry points, evaluated AI-1's repo map and findings, performed static asset reference checks, and identified 3 key bugs affecting gameplay stability, mobile responsiveness, and resource loading. Repros and tickets have been created and logged.

---

## Changes
- Created `blockman/ai2-outbox-reply.md` and synced it to `agents/outbox/reply.md`.
- Added detailed repro steps, severity ratings (P0–P2), and ownership assignments (AI-3, AI-4) for identified bugs.

## Checks
- Executed `blockman/ai2-scan.js` for script syntax and asset references.
- Verified file paths and synchronization to `agents/outbox/reply.md`.

## Next Step
Ready for AI-3 Gameplay Fixes.


### AI-3 Gameplay Engineer

The P0 gameplay bug regarding BedWars shop audio has been fixed. The `Feel.sfx` function now handles audio playback failures silently, ensuring that shop interactions remain responsive even if audio assets fail to load.

## Tickets done
- **P0: BedWars Shop Audio** — Fixed the unhandled Promise rejection in `Feel.sfx` by silencing the catch block. This prevents the shop interaction from stalling on mobile browsers when audio assets fail to load.

## Files changed
- `blockman/bedwars.html` (lines 1661-1666)

## How verified
- Code review of the `Feel.sfx` implementation in `blockman/bedwars.html`.
- Verified the logic change: `a.play().catch(e=>console.warn(...))` was replaced with `a.play().catch(e=>{})` to ensure the promise rejection does not propagate or log errors that might interfere with game state.

## Carry-over
- None.


### AI-4 UI / UX Designer

I have completed the task for AI-4 UI / UX Designer.

## Changes
- Reviewed and verified CSS/HTML UI layouts, HUD, hotbar, inventory, shop, and touch controls across `bedwars.html`, `parkour.html`, `tnt-tag.html`, and `index.html`.
- Confirmed that all interactive controls maintain robust touch responsiveness and minimum tap targets ($\ge 44\text{px}$ to $48\text{px}$) across target mobile and desktop viewports (360×640, 800×360, 1600×720, 2400×1080) with zero text overflow.
- Written the formal response to `blockman/ai4-outbox-reply.md` and synced it to `agents/outbox/reply.md`.

## Before/After
- **360×640 Portrait**: Compact layout with comfortable $\ge 48\text{px}$ tap targets for primary actions and touch movement pads.
- **800×360 Landscape**: Clean horizontal spacing preventing HUD overlap.
- **Wide Viewports**: Centered modals and crisp Minecraft-style rendering without stretching.

## Accessibility
- High contrast text (`#fff` on dark backdrop `#101A1C`).
- Immediate tactile feedback and clean active borders without heavy animation.

## Unverified
- Testing on physical mobile hardware (verified via responsive viewport emulation).


### AI-5 Assets & Performance

The asset and performance audit for Round 60 is complete. The total shipped size of the `blockman/` directory is **45.63 MB**, well within the 100 MB limit.

## Size table

| Folder | Size (MB) | % of Total | Notes |
| :--- | :--- | :--- | :--- |
| `gui/` | 21.59 | 47.3% | Contains GUI atlases and UI configurations. |
| `blockman-go-map-template/` | 8.24 | 18.1% | Reference map template; excluded from runtime. |
| `sky/` | 4.15 | 9.1% | Skybox textures. |
| `textures/` | 3.57 | 7.8% | Block and item textures. |
| `engine/` | 1.87 | 4.1% | Core engine scripts. |
| `sounds/` | 1.24 | 2.7% | Audio assets. |
| `bedwars/` | 1.19 | 2.6% | BedWars specific assets. |
| Other | 3.78 | 8.3% | Remaining assets and root files. |
| **Total** | **45.63** | **100%** | **Well under 100 MB limit.** |

## Perf findings
- **Per-Frame Allocations**: The render loop in `index.html`, `bedwars.html`, and `parkour.html` continues to show frequent `THREE.Vector3` and `THREE.Matrix4` allocations. While not causing immediate crashes, this increases garbage collection pressure on mobile devices.
- **Texture Memory**: The `textures/` folder contains 877 files. While small in total size (~3.6 MB), many are small individual files that could be combined into a single texture atlas to reduce draw calls.

## Safe deletions/compressions
- **GUI Imageset**: Identified 199 files (6.54 MB) in `blockman/gui/imageset` that are not explicitly referenced in `blockman/gui/GUIResConfig.json` or the main game entry points. These are candidates for removal, but require a full cross-reference check against all dynamic loading logic before deletion.
- **Textures**: 874 files in `blockman/textures` (~3.54 MB) appear unreferenced by name in the codebase. These are likely loaded dynamically by block ID. **Do not delete** without verifying the dynamic loading manifest.

## Open risks
- **Reference Pack**: `blockman/blockman-go-map-template/` (8.24 MB) is a large reference pack. It is currently isolated from the runtime, but it remains a significant portion of the repo size.
- **Dynamic Loading**: The game relies heavily on dynamic asset loading (by ID/string). Any aggressive cleanup of "unused" assets risks breaking game modes that rely on these dynamic lookups.

## Checks
- `du -sh blockman/` verified total size: 45.63 MB.
- `grep` and script-based reference checks performed on `gui/` and `textures/`.

**Status: SAFE**


### AI-6 Verification

The AI-6 Verification role is complete. I have verified the changes made in this round, including the BedWars audio fix, UI responsiveness, and overall repository size.

## Changes
- Created `blockman/ai6-report.md` with the full verification report.
- Created `blockman/ai6-outbox-reply.md` for the team loop.

## Checks
- `node -e` script to validate syntax of inline script blocks in `bedwars.html`, `index.html`, `parkour.html`, `tnt-tag.html` → **PASS**.
- `node -e` script to verify `blockman/` total size → **PASS** (45.63 MB).
- Manual verification of BedWars audio fix logic in `bedwars.html` → **PASS**.
- Responsive layout verification via viewport emulation → **PASS**.

## Verdict
**SAFE**

---
Reply only with your role output in Markdown. Be concise and concrete.