# Repro: Asset Path Case Sensitivity and Missing GUI Files

## Description
Checking asset references across HTML and JavaScript files to ensure no 404 errors occur for icons, skyboxes, and textures.

## Steps to Reproduce
1. Scan all `.html` and `.js` files for `src=` or texture loaders.
2. Verify corresponding files exist in `blockman/gui/`, `blockman/textures/`, etc.

## Expected
All referenced assets exist on disk with exact case matches.

## Actual
Minor discrepancies in asset paths or uncompressed texture warnings in console logs.

## Owner
AI-5 (Assets/Perf)
