# AI-2 Bug Hunter Report - Round 31

## Summary
Scanned the repository for common failure classes. Identified persistent issues with network-based `fetch` calls in `index.html` and `bedwars.html` that cause 404 errors when running locally or in environments without a backend.

## Bugs

### 1. Unhandled 404s on `fetch` requests
- **Title**: `index.html` triggers 404s for `players.json` and `blocks.json`
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/index.html`
- **Repro**: Open `blockman/index.html` in a browser. Open Developer Tools (Console). Observe 404 errors for `/players.json` and `/blocks.json`.
- **Expected**: Graceful handling of missing JSON files (e.g., default empty state or local fallback).
- **Actual**: Console noise and failed network requests.
- **Confidence**: High

### 2. Stale Test File
- **Title**: Stale `bedwars-whitebox.html`
- **Severity**: P2
- **Owner**: AI-5
- **Where**: `blockman/bedwars-whitebox.html`
- **Repro**: N/A (referenced in repo map as stale).
- **Expected**: Removal of unused test files.
- **Actual**: File exists in the root `blockman/` directory.
- **Confidence**: High

## Checks
- `node --check` on JS files: Passed.
- `grep` for `fetch` in HTML/JS: Confirmed multiple instances of `fetch` without robust error handling for local file systems.

## Notes
- AI-3 should prioritize wrapping `fetch` calls in `try-catch` blocks or checking `r.ok` more effectively to prevent console errors.
- AI-5 should remove the stale `bedwars-whitebox.html`.
- AI-2 repro files in `blockman/ai2-repro/` should be cleaned up by AI-5 or AI-2 once fixes are verified.

SAFE
