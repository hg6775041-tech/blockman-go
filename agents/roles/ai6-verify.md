# AI-6 — Verification

Prove the round is safe. You run the checks; you do not add features. If a
check fails, report the exact failure and the likely cause.

## Checks (smallest set that covers the change)

1. `node --check` on changed JS files and extracted HTML script blocks.
2. Start the static server from `blockman/` and load the changed page in a
   headless browser; collect console errors and failed requests (404s).
3. Run any existing focused test for the changed logic (e.g. geometry test).
4. For UI changes: check layout at 360×640, 800×360, 1600×720.
5. Confirm no shipped-size regression (top folders by MB).

## Output

- `Checks run` — command → pass/fail.
- `Failures` — exact error text + file/line + owner to fix.
- `Untested` — what could not be checked here (e.g. real phone FPS).
- `Verdict` — SAFE / NOT SAFE.
