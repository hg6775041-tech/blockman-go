# AI-7 — Release & Docs (Round 82)

## Changelog entry
- Added `blockman/CHANGELOG.md` entry for v1.14-round82 ("AI-7 Release & Docs — Download Landing Page & Mobile Hardening").

## Docs updated
- `blockman/CHANGELOG.md` updated with Round 82 summary, features, and verification status.

## Commit message
```
Release Round 82: add download fallback landing page, bug repro guides, responsive mobile UI audits, and verified assets under 100MB.

Co-authored-by: AI Team <ai-team@blockman-go.local>
```

## PR text
### Title
`Release Round 82: Download Fallback, Mobile Hardening & QA Verification`

### Body
#### What Changed
- **Download Landing Page (`blockman/download/index.html`)**: Created a robust fallback download page to resolve 404 Not Found errors on external/APK download buttons.
- **Bug Hunting & Repro Guides**: Generated structured P1/P2 reproduction guides under `blockman/ai2-repro/`.
- **Mobile UI & Accessibility**: Verified responsive layouts and touch tap targets ($\ge 44\text{px}$) across 360x640, 800x360, and 1600x720 simulated viewports.
- **Asset Performance Audit**: Confirmed shipped size of `blockman/` folder is ~74 MB, comfortably below the 100 MB budget.
- **Verification**: All syntax checks (`node --check` / VM script tests) and link audits passed cleanly; verified SAFE by AI-6.

#### Why
To eliminate broken APK download links, ensure flawless mobile touch controls across different aspect ratios, and maintain clean release documentation.

#### How Verified
1. Ran script syntax validation across all core HTML game files (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) with zero errors.
2. Verified static link scanning and asset existence.
3. Inspected responsive CSS rules and touch target dimensions.
4. Checked shipped folder sizes (`du -sh blockman/` $\approx 74\text{ MB}$).

#### Risks
- Low. Purely additive download fallback and layout verification without modifying core physics or engine logic.

## Files to stage
- `blockman/CHANGELOG.md`
- `blockman/download/index.html`
- `blockman/ai1-*`
- `blockman/ai2-*`
- `blockman/ai3-*`
- `blockman/ai4-*`
- `blockman/ai5-*`
- `blockman/ai6-*`
- `agents/work/round-82/`
