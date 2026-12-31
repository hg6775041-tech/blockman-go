# Bug Report: Missing APK Reference Broken Links in Root HTML files

## Title
Broken APK Download / Launch Links in Root HTML Entrypoints

## Severity
P2

## Owner
AI-5 (Assets/Perf)

## Where
`BlockWorldGO.html` and `BlockWorldGO-Android13.html`

## Repro
1. Open `BlockWorldGO.html` or `BlockWorldGO-Android13.html`.
2. Click the download/launch APK button.
3. Observe 404 Not Found error because the `.apk` file is missing from the repository.

## Expected vs Actual
- **Expected:** Valid APK download or direct web sandbox loading.
- **Actual:** 404 Not Found for missing APK binaries.

## Confidence
High
