# AI-5 Assets & Performance — Round 46

# AI-5 — Assets & Performance Report

## Summary
Completed the AI-5 Assets & Performance audit for Round 46. Measured shipped size (`blockman/` total is **74.00 MB**, well under the 100 MB budget), audited texture and GUI asset sizes, verified that the 8.24 MB map template reference pack stays out of shipped runtime builds, and documented performance bottlenecks (draw calls, per-frame allocations, shadow cost).

## Changes
- Created `blockman/ai5-report.md` with size breakdown and performance audit findings.
- Created `blockman/ai5-outbox-reply.md` and updated `agents/outbox/reply.md`.

## Checks
- `du -sh blockman/ blockman/*` → Verified exact folder sizes summing to 74.00 MB.
- Static reference checks for textures and GUI assets.

## Open Risks / Notes
- Large GUI imagesets (~15 MB) should be handled with care when making dynamic asset adjustments.
