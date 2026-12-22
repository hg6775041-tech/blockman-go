# Bug Repro 5: Orphaned Design / Report Documents in Root / Design Folders

## Severity
P2

## Owner
AI-5 Assets/Perf

## File & Line
`design/difficulty-report.md` and old scout reports

## Description
Stale or duplicate design artifacts and report files (`design/difficulty-report.md`) are present without active integration into the game build or documentation index, creating repository clutter.

## Minimal Repro Steps
1. Inspect file tree under `design/`.
2. Check references across entry points (`games.html`, `index.html`).
3. Notice lack of references.

## Expected vs Actual
- **Expected:** Clean documentation structure aligned with active team reports.
- **Actual:** Orphaned report file.
