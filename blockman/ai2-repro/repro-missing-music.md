# Repro: Missing Music Asset Folder

## Title
Missing `blockman/music/` directory causing 404 on background tracks / audio init.

## Severity
P0

## Owner
AI-5 (Assets/Perf)

## Where
`blockman/bedwars.html` / `blockman/index.html` audio loaders referencing `music/`

## Repro Steps
1. Open `blockman/bedwars.html` in browser or inspect asset folder structure.
2. Check network console for requests to `music/bgm.mp3` or similar.
3. Observe 404 Not Found error.

## Expected vs Actual
- **Expected:** Music folder exists with fallback audio tracks.
- **Actual:** `blockman/music/` folder is missing (verified in AI-1 scout size snapshot).

## Confidence
High
