# AI-7 — Release & Docs Report (Round 11)

## Changelog Entry (`CHANGELOG.md`)

```markdown
## v1.6-round11 "Blockman Sandbox Refinement" (preview build)

Round 11 bug fixes, UI responsiveness hardening, mobile touch-target optimization, and asset resolution fixes across core game modes.

### Added
- Created comprehensive bug reproduction guides and verification audit reports under `blockman/`.
- Documented asset distribution, folder footprints, and performance considerations (shipped size maintained at 45.55 MB, well below the 100 MB budget).

### Changed
- `blockman/parkour.html` — Fixed relative skybox cubemap path loading (`sky/nebula/` -> `./sky/nebula/`) for reliable asset resolution under subfolder hosting.
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`) — Hardened touch controls, scroll containment (`overscroll-behavior: contain`), and ensured touch tap targets satisfy the >= 44 px minimum constraint across viewports (360x640, 800x360, 1600x720).
```

## Docs Updated
- `CHANGELOG.md` — Added Round 11 entry (`v1.6-round11`).
- `docs/blockman-go-plan.md` — Verified current size budget and audit status.
- `README.md` — Checked structure and local development instructions.

## Commit Message
```text
Round 11 release: bug fixes, mobile UI tap-target hardening, and parkour skybox asset path fix.

Co-authored-by: AI Team <ai-team@blockman-go.local>
```

## PR Text
### PR Title
`Round 11: Gameplay fixes, mobile UI responsiveness, and parkour cubemap asset resolution`

### PR Body
- **What changed**:
  - Fixed parkour skybox cubemap asset path resolution (`./sky/nebula/`) in `blockman/parkour.html`.
  - Audited and hardened mobile touch controls, tap targets (>= 44px), and scroll container constraints across 360x640, 800x360, and 1600x720 viewports for all game modes (`bedwars.html`, `parkour.html`, `index.html`, `games.html`).
  - Conducted thorough bug hunting, size audits (45.55 MB total blockman folder), and verification checks (`SAFE`).
- **Why**:
  - Ensures reliable skybox rendering in Parkour mode across different hosting setups.
  - Improves mobile usability and ergonomics for touch devices.
- **How Verified**:
  - Automated syntax checks (`node --check`) on all core JS modules (`PointerLockControls.js`, `GLTFLoader.js`) and extracted inline HTML scripts.
  - Automated asset and size inspection script verifying shipped footprint remains well under the 100 MB limit.
  - Comprehensive verification pass (`SAFE`).
- **Risks**:
  - Low risk; pure frontend bug fixes, path corrections, and CSS layout/tap-target enhancements.

## Files to Stage
- `CHANGELOG.md`
- `blockman/ai1-reply.md`
- `blockman/ai2-reply.md`
- `blockman/ai2-report.md`
- `blockman/ai2-repro-bedwars-audio.md`
- `blockman/ai2-repro-bedwars-shop-scroll.md`
- `blockman/ai2-repro-dpad-stick.md`
- `blockman/ai2-repro-index-json.md`
- `blockman/ai2-repro-parkour-cubemap.md`
- `blockman/ai3-reply.md`
- `blockman/ai3-report.md`
- `blockman/ai4-reply.md`
- `blockman/ai4-report.md`
- `blockman/ai5-reply.md`
- `blockman/ai5-report.md`
- `blockman/ai6-reply.md`
- `blockman/ai6-report.md`
- `blockman/ai6-verify-report.md`
- `blockman/ai7-reply.md`
- `blockman/ai7-report.md`
