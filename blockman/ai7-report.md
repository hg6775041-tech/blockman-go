# AI-7 Release & Documentation — Round 18

## 1. Changelog Entry (for CHANGELOG.md)

```markdown
## v1.18-round18 "Round 18 Sandbox & UI Refinement" (preview build)

Round 18 bug fixes, mobile touch responsiveness enhancements, shop scroll overflow remediation across core game modes, and asset footprint audit (74 MB total `blockman/` folder footprint, well within the <100 MB shipped budget).

### Added
- Comprehensive bug reproduction guides, UI/UX responsiveness audit reports, and asset performance reports under `blockman/`.

### Changed
- `blockman/bedwars.html` & `blockman/bedwars-whitebox.html` — Fixed shop panel scrolling (`overflow-y: auto`, `.shoppanel` constraints) for mobile viewports (360x640, 800x360).
- `blockman/parkour.html` & `blockman/index.html` — Hardened touch d-pad and jump/hit controls (`pointerdown` handling and `setPointerCapture`) and verified responsive layout breakpoints across mobile/tablet/desktop form factors.
- Audio context handling across core modes — Added robust AudioContext fallback and user-gesture resumption handling.
```

## 2. Docs Updated
- `CHANGELOG.md` (Release entry for v1.18-round18).
- `docs/blockman-go-plan.md` & README documentation referencing asset size limits (<100 MB shipped budget, current active `blockman/` folder at 74 MB).
- Detailed audit and verification reports created in `blockman/`:
  - `blockman/ai1-step2-report.md`
  - `blockman/ai2-step3-report.md`
  - `blockman/ai3-reply.md`
  - `blockman/ai4-report.md`
  - `blockman/ai5-report.md`
  - `blockman/ai6-report.md`

## 3. Commit Message
```text
Round 18: Sandbox bug fixes, mobile touch & shop scroll polish, and asset footprint audit

Co-authored-by: AI Team <ai-team@blockman-go.local>
```

## 4. PR Title & Body

### PR Title
`Round 18 Release: Sandbox Polish, Touch & Shop Scroll Fixes, and Asset Audit`

### PR Body
```markdown
## What changed
- **BedWars Shop Scroll Overflow:** Fixed shop container sizing (`overflow-y: auto` and `.shoppanel` max-height constraints) so item lists remain fully accessible on compact mobile viewports (360x640, 800x360).
- **Mobile Touch Controls & D-Pad:** Hardened touch handling (`pointerdown` and `setPointerCapture`) for D-pad, jump, and attack buttons across Parkour, BedWars, and the main Sandbox (`index.html`).
- **Audio Context Resilience:** Added fallback handling and user-gesture activation for WebAudio contexts across all core HTML experiences.
- **Asset & Performance Audit:** Verified that the total `blockman/` folder footprint stands at 74 MB (well within the <100 MB shipped budget), with large template folders (`blockman-go-map-template`, 30 MB) excluded from runtime shipping builds.
- **Documentation & Verification:** Added comprehensive agent logs, bug reproduction notes, and release verification checks in `blockman/` and `CHANGELOG.md`.

## Why
Ensures smooth gameplay, reliable mobile touch input, and pristine UI scaling across all supported form factors (phones, tablets, desktops) without regressions.

## How Verified
- Static syntax check of embedded script blocks in all HTML files (`bedwars-whitebox.html`, `index.html`, `parkour.html`, `tnt-tag.html`).
- Automated and manual layout verification across 360x640, 800x360, and 1600x720 viewports.
- Shipped asset size verification (`du -sh blockman/` = 74 MB).
- Agent pipeline verification (`node agents/loop.mjs --check` passed cleanly with status `SAFE`).

## Risks & Mitigations
- **Risk:** Touch control conflicts on older mobile browsers.
  - *Mitigation:* Explicit `pointerdown` listeners with touch-action cancellation and robust event capture.
- **Risk:** Asset bundle size creep.
  - *Mitigation:* Strict asset tracking and exclusion of bulky template source files from runtime builds.
```

## 5. Files to Stage
```text
CHANGELOG.md
docs/blockman-go-plan.md
blockman/ai1-step2-report.md
blockman/ai2-step3-report.md
blockman/ai3-reply.md
blockman/ai4-report.md
blockman/ai5-report.md
blockman/ai6-report.md
blockman/ai7-report.md
```
