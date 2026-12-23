# AI-5 Reply — Round 13

Completed asset audit and performance review for Round 13.
- Total `blockman/` size: ~73 MB (shipped core footprint ~43 MB excluding 30 MB map template).
- Verified `blockman/blockman-go-map-template/` is excluded from runtime game mode references.
- Documented size table, perf findings (draw calls, per-frame allocations, shadow cost), and safe exclusion guidelines in `blockman/ai5-report.md`.
