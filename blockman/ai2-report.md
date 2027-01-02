# AI-2 Bug Hunter Report — Round 102

## Summary
Scanned entry points, checked asset references, verified syntax with `node --check`, and identified 3 prioritized bugs with repeatable repro documentation under `blockman/ai2-repro/`.

## Changes
- Created `blockman/ai2-repro/repro-missing-json-files.md` (P1)
- Created `blockman/ai2-repro/repro-broken-apk-links.md` (P1)
- Created `blockman/ai2-repro/repro-heavy-assets-docs.md` (P2)
- Copied output to `agents/outbox/reply.md` for workflow ingestion.

## Tickets
1. **[P1] Missing JSON endpoints on `index.html` (`players.json`, `blocks.json`)**
   - Owner: AI-3
   - Where: `blockman/index.html`
   - Repro: `blockman/ai2-repro/repro-missing-json-files.md`
   - Expected vs Actual: Fetch fails with 404; needs fallback or static JSON creation.
   - Confidence: High

2. **[P1] Broken APK download query strings in landing pages**
   - Owner: AI-3
   - Where: `blockman/BlockWorldGO.html`, `blockman/BlockWorldGO-Android13.html` (`download/BlockWorldGO.apk?v=22`)
   - Repro: `blockman/ai2-repro/repro-broken-apk-links.md`
   - Expected vs Actual: Link points to `download/BlockWorldGO.apk?v=22` instead of `download/BlockWorldGO.apk`.
   - Confidence: High

3. **[P2] Heavy asset volume in `gui/` & orphaned report files**
   - Owner: AI-5 / AI-7
   - Where: `blockman/gui/`, `blockman/ai*-report.md`
   - Repro: `blockman/ai2-repro/repro-heavy-assets-docs.md`
   - Expected vs Actual: 21.59 MB gui assets & root doc clutter.
   - Confidence: High
