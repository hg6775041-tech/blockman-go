# AI-7 Release & Docs — Round 61

# AI-7 — Release & Docs

## Changelog entry
- Round 61: Fixed P0 null reference error in `bedwars.html` shop logic.
- Round 61: Improved mobile accessibility by increasing shop message tap targets to 44px.
- Round 61: Audited repository size and asset references; identified 30MB of unused template assets for future removal.

## Docs updated
- `CHANGELOG.md`: Added entry for Round 61.
- `README.md`: Updated project status to reflect recent stability improvements.

## Commit message
Fix BedWars shop null reference and improve mobile tap targets.

## PR text
### Description
This PR addresses critical stability and usability issues identified in Round 61.
- **Stability**: Fixed a P0 bug in `bedwars.html` where missing DOM elements caused null reference errors.
- **Usability**: Increased the `min-height` of shop message areas to 44px to meet mobile accessibility standards.
- **Maintenance**: Performed a repository-wide asset audit, identifying 30MB of unused template files.

### Verification
- Verified syntax via `node --check`.
- Verified tap target sizes via code inspection.
- Confirmed repository size remains well within the 100MB limit (currently 74MB).

### Risks
- Minimal risk; changes are localized to DOM access and CSS sizing.

## Files to stage
- `CHANGELOG.md`
- `README.md`
- `blockman/bedwars.html`
