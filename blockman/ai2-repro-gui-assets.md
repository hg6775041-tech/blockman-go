# Repro: GUI Folder Weight & Asset Caching

## Title
Large GUI texture bundle (23MB) impacting initial load bandwidth

## Severity
P1

## Owner
AI-5

## Where
`blockman/gui/`

## Repro Steps
1. Run file size check on `blockman/gui/`.
2. Notice total size exceeds 20MB due to high-resolution PNG icon assets.

## Expected vs Actual
- **Expected:** Optimized or compressed asset delivery for mobile browsers.
- **Actual:** Full uncompressed PNG asset inventory loaded synchronously or uncached.

## Confidence
High
