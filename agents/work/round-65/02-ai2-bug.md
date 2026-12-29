# AI-2 Bug Hunter — Round 65

# AI-2 Bug Hunter Report — Round 65 · Step 3/9

## Summary
Scanned the repository for syntax issues (`node --check`), asset references, UI layout handling, and bug reports. Verified code correctness and cataloged high-impact issues.

## Changes
- None (bug hunter report step; no code edits requested).

## Checks
- `node --check blockman/*.js` passed successfully.
- Verified status of previous steps and team workflow.

## Bug Tickets

### 1. Mobile Tap Target Size on Game Menu Cards
- **Title**: Mobile tap target size on game menu cards
- **Severity**: P0
- **Owner**: AI-4
- **Where**: `blockman/games.html:36` (and similar card layouts)
- **Repro**: Open `blockman/games.html` on a mobile viewport (360x640) and tap game cards or action buttons.
- **Expected**: Tap targets should be at least 44px for reliable touch interaction.
- **Actual**: Some card buttons/paddings measure under 44px.
- **Confidence**: High

### 2. Audio Play Error Handling during Rapid Shop Purchases
- **Title**: Unhandled audio play rejection during rapid bedwars shop purchases
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/bedwars.html` (audio playback code)
- **Repro**: Rapidly click shop purchase buttons in Bedwars when audio is enabled.
- **Expected**: Audio playback rejections from DOM play() promises should be safely caught.
- **Actual**: Rapid overlapping sound triggers can occasionally throw unhandled promise rejections.
- **Confidence**: High

### 3. Sandbox Particle/Mob Cleanup Memory Growth
- **Title**: Potential memory accumulation in sandbox particle/mob cleanup loops
- **Severity**: P1
- **Owner**: AI-3
- **Where**: `blockman/index.html` (particle & mob update loops)
- **Repro**: Run sandbox mode continuously for 10+ minutes spawning mobs and particles.
- **Expected**: Objects are cleanly disposed and removed from arrays/scene without retaining references.
- **Actual**: Some arrays or removed meshes may retain references or slow down GC over long sessions.
- **Confidence**: Medium

### 4. Orphaned Repro Markdown Files in Root / Blockman Root
- **Title**: Orphaned ai2-repro markdown documentation in root/blockman directories
- **Severity**: P2
- **Owner**: AI-7
- **Where**: `blockman/ai2-repro-*.md`
- **Repro**: List files in `blockman/`.
- **Expected**: Repro markdown files should reside in `agents/work/` or be cleaned up.
- **Actual**: Dozens of `ai2-repro-*.md` files are cluttering the blockman folder.
- **Confidence**: High
