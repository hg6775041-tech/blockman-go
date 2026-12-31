# Bug Report: Missing Assets in blockman/

## Title
Missing shared asset folders in root

## Severity
P1

## Owner
AI-5

## Where
`blockman/`

## Repro
Run `ls -d blockman/textures` or `ls -d blockman/sounds`.

## Expected
Shared assets like `textures/` and `sounds/` should be available in the root or properly referenced.

## Actual
The folders exist inside `blockman/` but are not present at the root level, which may cause 404s if the game expects them at the root.

## Confidence
High
