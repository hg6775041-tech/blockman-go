# AI-2 Bug Hunter Report — Round 29

## Summary
Scanned codebase, executed `node blockman/ai2-scan.js`, verified asset 404s and syntax issues, and created reproduction documents under `blockman/ai2-repro/`. Ranked top 3 bugs by severity and user impact.

## Changes
- Created repro documentation files:
  - `blockman/ai2-repro/bug1-absolute-paths.md`
  - `blockman/ai2-repro/bug2-parkour-cubemap.md`
  - `blockman/ai2-repro/bug3-mobile-overflow.md`
- Updated `blockman/ai2-outbox-reply.md` and copied to `agents/outbox/reply.md`.

## Checks
- `node blockman/ai2-scan.js` — successfully scanned for asset references and reported 404s.

## Tickets & Bugs

### 1. Absolute Asset Paths in Sandbox Index
- **Title**: Absolute Asset Paths (`/players.json`, `/blocks.json`) in Sandbox Index
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/index.html`
- **Repro**: See `blockman/ai2-repro/bug1-absolute-paths.md`. Fetching `/players.json` or `/blocks.json` directly from root fails under static file servers.
- **Expected vs Actual**: Expected relative `./players.json` / `./blocks.json`, actual absolute `/players.json` causes 404.
- **Confidence**: High

### 2. Missing Cubemap Textures in Parkour Mode
- **Title**: Missing Cubemap Textures (`cubemap_0.png` - `cubemap_5.png`) in Parkour Mode
- **Severity**: P1
- **Owner**: AI-5
- **Where**: `blockman/parkour.html`
- **Repro**: See `blockman/ai2-repro/bug2-parkour-cubemap.md`. CubeTextureLoader attempts to load `cubemap_0.png` through `cubemap_5.png` which result in 404s.
- **Expected vs Actual**: Expected skybox textures to load without 404s, actual console 404 errors.
- **Confidence**: High

### 3. Mobile Viewport Overflow and Tap Targets
- **Title**: Mobile Viewport Overflow and Small Tap Targets in BedWars / Parkour
- **Severity**: P2
- **Owner**: AI-4
- **Where**: `blockman/bedwars.html`, `blockman/parkour.html`
- **Repro**: See `blockman/ai2-repro/bug3-mobile-overflow.md`. Testing on 360x640 mobile viewports reveals tap targets below 44px and potential overflow.
- **Expected vs Actual**: Expected touch-friendly UI (>= 44px tap targets), actual cramped UI controls.
- **Confidence**: High
