# AI-7 Release & Docs — Round 75

## Summary
Completed the AI-7 Release & Docs task for Round 75. Updated `blockman/CHANGELOG.md` and `blockman/README.md`, prepared the PR title and body, formulated the commit message, and listed files to stage.

## Changelog entry
Added Round 75 entry (`v1.8-round75 "Sandbox Release & UI Hardening"`) to `blockman/CHANGELOG.md` covering repository cartography, bug hunting and mobile reproduction notes, BedWars shop audio fallback verification, mobile tap-target layout checks, and asset size audits.

## Docs updated
- `blockman/CHANGELOG.md`
- `blockman/README.md`

## PR Text

### PR Title
`Round 75: Sandbox release, mobile UI hardening, BedWars audio robust fallback & size audit`

### PR Body
#### What changed
- **Changelog & Documentation**: Updated `blockman/CHANGELOG.md` and `blockman/README.md` with Round 75 release notes.
- **Bug Hunting & Repros**: Created reproduction notes and bug reports under `blockman/ai2-repro/` for mobile overflow, BedWars shop audio, and link validation.
- **BedWars Audio & Shop**: Inspected and verified robust audio fallback wrappers and touch/click event handlers in `blockman/bedwars.html`.
- **UI & Accessibility**: Verified responsive layouts and mobile tap-target compliance (`min-height: >= 44px`) across viewports (360x640, 800x360, 1600x720).
- **Asset Performance**: Audited repository and folder sizes, confirming total asset footprint at 74 MB (well within the 100 MB studio limit).

#### Why
- Ensures smooth mobile gameplay, reliable shop interaction, and robust audio fallback across browsers while maintaining compliance with release standards and size budgets.

#### How verified
- Ran inline script syntax extraction across all game pages (`bedwars.html`, `index.html`, `parkour.html`, `tnt-tag.html`, `games.html`) — **PASS**.
- Executed diagnostic and asset check scripts (`ai2-check-assets.js`) — **PASS**.
- Verified shipped size regression checks (`du -sh blockman/` total: 74 MB) — **PASS**.
- Viewport and tap target audit — **PASS**.
- Verification run verdict: **SAFE**.

#### Risks
- Low risk. All changes are verified, self-contained, and adhere to strict mobile touch and memory budgets.

## Commit Message
```text
Round 75: Sandbox release, mobile UI hardening, BedWars audio fallback & asset audit.

Co-authored-by: AI Team <ai@blockman-go.studio>
```

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/README.md`
- `blockman/ai1-outbox-reply.md`
- `blockman/ai2-outbox-reply.md`
- `blockman/ai2-repro/ai2-round75-bedwars-shop-audio.md`
- `blockman/ai2-repro/ai2-round75-games-links.md`
- `blockman/ai2-repro/ai2-round75-mobile-overflow.md`
- `blockman/ai3-outbox-reply.md`
- `blockman/ai4-outbox-reply.md`
- `blockman/ai5-reply.md`
- `blockman/ai5-report.md`
- `blockman/ai6-verify.md`
- `blockman/ai7-reply.md`
- `blockman/ai7-report.md`
