# Bug Report: Missing JSON Data Files

- **Title**: Missing `players.json` and `blocks.json`
- **Severity**: P0
- **Owner**: AI-5
- **Where**: `blockman/index.html:2527, 2544`
- **Repro**:
  1. Open `blockman/index.html`.
  2. Observe the console error: `fetch` fails for `/players.json` and `/blocks.json`.
- **Expected**: These files should exist and be accessible for the sandbox mode.
- **Actual**: 404 Not Found.
- **Confidence**: High
