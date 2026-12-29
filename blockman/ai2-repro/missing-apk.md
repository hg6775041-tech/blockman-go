# Bug Report: Missing APK Download Directory

## Title
Missing `download/` directory for APKs

## Severity
P1

## Owner
AI-5

## Where
`BlockWorldGO.html:15`

## Repro
1. Open `BlockWorldGO.html` in a browser.
2. Click the "Download APK" button.
3. Observe 404 error in the browser console or network tab.

## Expected
The button should link to a valid APK file in a `download/` directory.

## Actual
The `download/` directory does not exist, and the link is broken.

## Confidence
High
