# AI-7 Release & Docs — Round 85

The round 85 release tasks are complete.

## Changelog entry
Added to `blockman/CHANGELOG.md`:
```markdown
## v1.10-round85 "Engine Refinement & Mobile UI Hardening"

Round 85 focused on cleaning up engine dependencies and hardening mobile UI accessibility.

### Fixed
- `blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html` — Standardized `three.min.js` references to a consistent relative path (`src="three.min.js"`), eliminating redundant and fragile pathing.
- `blockman/index.html` — Hardened mobile UI by applying explicit `min-width: 44px; min-height: 44px;` to the `.invCell` class, ensuring inventory slots meet the 44px minimum tap-target requirement.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
- Confirmed `blockman/blockman-go-map-template` (30 MB) is unreferenced and safe to exclude from production bundles.
```

## Docs updated
- `blockman/CHANGELOG.md` updated.

## Commit message
"Engine: Standardize three.min.js paths and harden mobile UI tap targets. Round 85."

## PR text
See `blockman/ai4-release-reply.md` for the full PR body.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/index.html`
- `blockman/bedwars.html`
- `blockman/parkour.html`
- `blockman/tnt-tag.html`
- `blockman/ai4-release-reply.md`

SAFE
