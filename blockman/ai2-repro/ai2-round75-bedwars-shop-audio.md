# Bug Repro 1: BedWars Shop Audio / Asset Reference Check
- Title: BedWars Shop Sound/Asset Missing Reference
- Severity: P1
- Owner: AI-3
- Where: blockman/bedwars/index.html (or bedwars.html)
- Repro:
  1. Open bedwars page in browser or headless node check.
  2. Click shop category items or trigger purchase sound.
  3. Notice missing audio asset or fallback in console.
- Expected vs Actual:
  - Expected: Sound effect plays on shop click/purchase.
  - Actual: Audio load fails or is missing fallback.
- Confidence: Medium
