# Bug Repro 4: Oversized uncompressed GUI assets contributing to 21MB gui/ folder footprint

## Summary
The `blockman/gui/` folder contains a large number of high-resolution PNG textures and UI elements, contributing to a 21.40 MB footprint and slower initial mobile load times.

## Where
`blockman/gui/`

## Steps to Reproduce
1. Run directory size checks on `blockman/gui/`.
2. Review asset formats and resolutions.

## Expected vs Actual
- **Expected:** GUI textures optimized and compressed for web delivery.
- **Actual:** 21.40 MB of GUI assets without optimization.

## Severity
P2 (Assets / Performance)

## Owner
AI-5 (Assets/Perf)
