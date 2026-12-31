# Bug Report: Inconsistent/Redundant three.min.js references

## Title
Redundant and potentially fragile `three.min.js` references

## Severity
P1

## Owner
AI-3

## Where
`blockman/index.html`, `blockman/bedwars.html`, `blockman/parkour.html`, `blockman/tnt-tag.html`

## Repro
1. Open each file in a text editor.
2. Observe `<script src="./three.min.js"></script>` is hardcoded in every file.
3. If the file structure changes (e.g., moving a game mode to a subdirectory), this reference will break.

## Expected
A centralized or relative-path-safe way to include the core engine library.

## Actual
Hardcoded relative path `./three.min.js` in every HTML file.

## Confidence
High
