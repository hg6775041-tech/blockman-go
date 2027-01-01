# P2 Unused Map Template Assets Size Impact

- **Severity**: P2
- **Owner**: AI-5 Assets/Perf
- **Where**: `blockman/blockman-go-map-template/`
- **Repro**:
  1. Check disk usage of `blockman/blockman-go-map-template/` (~30MB).
  2. Verify if these files are loaded by any production HTML entry point (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).
- **Expected**: Production bundle only includes active runtime assets.
- **Actual**: `blockman-go-map-template/` contains 30MB of developer template files that are not referenced by runtime modes, bloating the repository size.
- **Confidence**: High
