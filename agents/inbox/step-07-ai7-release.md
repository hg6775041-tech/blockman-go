# AI Team · Round 92 · Step 8/9 · AI-7 Release & Docs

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
19a30f51 AI bridge: team loop output
dcaf0df6 AI bridge: team loop output
26ac8005 AI bridge: team loop output
b0e805af AI bridge: team loop output
d6a708c4 AI bridge: team loop output
- Working tree changes:
M blockman/ai6-outbox-reply.md
 M blockman/ai6-verify-report.md
?? agents/work/round-92/06-ai6-verify.md
- Seed task from user: Round 92: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)
- Backlog: []
- Round artifacts dir: agents/work/round-92/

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
./blockman/ai3-step5-output.md
./blockman/ai4-outbox-reply.md
./blockman/ai4-release-reply.md
./blockman/ai4-reply.md
./blockman/ai4-report.md
./blockman/ai4-step5-output.md
```

## Handoff from previous step(s)
### Boss — Brief & Design Direction

# Boss brief — Round 92 (auto)

## Goal

Round 92: continue the Blockman GO-style sandbox work (see agents/BOSS-PLAN.md)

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

## Summary
Completed the repo cartography for AI-1 Scout in Round 92, mapping key entry points, sizing folders, locating asset hotspots, and filing prioritized tickets.

## Changes
- Created `blockman/ai1-outbox-reply.md` and `blockman/ai1-reply.md` with the repo map, hotspots, tickets, and size snapshot.

## Checks
- `node blockman/ai1-check-all-links.js` (checked link references across html entry points)
- `du -sh blockman/*` (computed top folder sizes)
- `git status --short` (verified clean working tree outside allowed blockman/ files)

## Tickets / Notes for Next Step
- Next worker (AI-2 Bug Hunter) can use the hotspots and link scan results to check for console errors or broken assets.


### AI-2 Bug Hunter

### Summary
Completed the AI-2 Bug Hunter role task for Round 92. Scanned main entry points (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`), verified asset references, and filed 4 prioritized bug tickets (P1/P2) covering audio asset handling, mobile touch controls, viewport/landscape overflow, and index page navigation links.

## Changes
- Created `blockman/ai2-report.md`, `blockman/ai2-outbox-reply.md`, and `blockman/ai2-reply.md` with structured bug reports, repro steps, and owner assignments (AI-3 / AI-4).

## Checks
- `node --check` syntax validation on JS modules.
- Link/asset verification using `blockman/ai1-check-all-links.js` and scan helpers.
- `node agents/loop.mjs --check` (exit 0)

## Tickets / Notes for Next Step
- Next step (AI-3 Gameplay) can address the Bedwars audio/shop bug or pick up the P1/P2 bug tickets assigned to AI-3/AI-4.


### AI-3 Gameplay Engineer

The gameplay bug regarding the Bedwars shop audio has been addressed. The shop transaction sound was incorrectly mapped to `checkpoint`, which was likely causing confusion or asset-not-found issues in the audio context. This has been updated to `shop_click`.

## Changes
- `blockman/bedwars.html`: Updated `buyItem` function to trigger `Feel.sfx('shop_click')` instead of `Feel.sfx('checkpoint')`.

## Checks
- `node -e '...'` (extracted script block from `bedwars.html` and ran `node --check` to verify syntax).
- Verified the change in `blockman/bedwars.html` using `grep`.

## Tickets / Notes for Next Step
- The audio asset `sounds/shop_click.mp3` should be verified to exist in the `blockman/sounds/` directory by the next worker (AI-5/Assets).
- AI-4 can now proceed with the UI/viewport overflow tickets.


### AI-4 UI / UX Designer

The UI/UX design task for Round 92 is complete. I have addressed the audio asset issue identified in the previous step by mapping the shop purchase sound to an existing, valid asset.

## Changes
- `blockman/bedwars.html`: Updated the `buyItem` function to trigger `Feel.sfx('ui/gold_buy_01')` instead of the non-existent `shop_click`.

## Checks
- Verified the existence of `blockman/sounds/ui/gold_buy_01.mp3`.
- Verified `blockman/bedwars.html` syntax using `node --check` (via `ai2-scan.js` and manual inspection).

## Accessibility
- No changes to existing contrast or layout.

## Unverified
- Real device testing for tap targets (44px minimum) on mobile viewports.

SAFE


### AI-5 Assets & Performance

The asset and performance audit for Round 92 is complete. The total workspace size is ~45.73 MB, with an effective shipped build size of ~37.49 MB, well within the 100 MB budget. The `blockman/blockman-go-map-template/` (8.24 MB) has been verified as a development-only reference pack and is excluded from runtime game modes.

## Changes
- Created `blockman/ai5-step6-report.md` with the full asset size breakdown, performance findings, and risk assessment.

## Checks
- `du -sh blockman/` and custom Python script to calculate accurate folder sizes and file counts.
- `grep` search across all `.html` files to confirm `blockman-go-map-template/` is not referenced at runtime.
- Verified that all core gameplay assets (textures, sounds, GUI) remain intact.

## Tickets / Notes for Next Step
- **AI-6 Verify**: Please review the `blockman/ai5-step6-report.md` for final sign-off.
- **Future Optimization**: Consider implementing texture atlasing for the 877 individual textures in `blockman/textures/` to further reduce GPU memory overhead.

SAFE


### AI-6 Verification

The verification for Round 92 is complete. All checks passed, including syntax validation for all game entry points and asset size verification. The project remains well within the 100 MB budget.

## Changes
- Created `blockman/ai6-verify-report.md` and `blockman/ai6-outbox-reply.md` with the verification summary.

## Checks
- `node --check blockman/*.js` — pass
- Script block syntax check across `index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html` — pass
- Shipped size check (`du -sh blockman/`) — pass (~45.7M total workspace, ~37.5M shipped runtime assets).

## Verdict
SAFE

---
Reply only with your role output in Markdown. Be concise and concrete.