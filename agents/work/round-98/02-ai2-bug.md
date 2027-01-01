# AI-2 Bug Hunter — Round 98

# AI-2 Bug Hunter Report

I have scanned the repo for common failure classes, validated assets, checked for insecure URLs, and created a minimal reproduction script for the identified bugs.

## Changes
- Created `blockman/ai2-repro-insecure-http.js` to reproduce and confirm insecure HTTP URLs in template JSON metadata.
- Generated `blockman/ai2-outbox-reply.md` with the full bug hunter findings and tickets.

## Bugs Found

### 1. Insecure HTTP URLs in Template Configuration
- **Title**: Insecure HTTP URLs in `modelRes.json`
- **Severity**: P0
- **Owner**: AI-5
- **Where**: `blockman/blockman-go-map-template/modelRes.json:2`
- **Repro**: `node blockman/ai2-repro-insecure-http.js`
- **Expected**: All asset URLs should use `https://` to ensure secure resource loading.
- **Actual**: `http://static.sandboxol.com/...` is used for `cover_url`, `file_url`, and `game_show_pic_url`.
- **Confidence**: High

### 2. Insecure TexturePacker Metadata URLs
- **Title**: Insecure HTTP URLs in TexturePacker metadata
- **Severity**: P2
- **Owner**: AI-5
- **Where**: Multiple `blockman/gui/imageset/*.json` files
- **Repro**: `grep "http://www.texturepacker.com" blockman/gui/imageset/*.json`
- **Expected**: Metadata app fields should be updated to `https` or stripped.
- **Actual**: `http://www.texturepacker.com` is used in multiple JSON metadata fields.
- **Confidence**: High

## Checks
- Executed `node blockman/ai2-check-assets.js` — All local HTML file asset paths exist properly.
- Executed `node blockman/ai2-repro-insecure-http.js` — Successfully reproduced the insecure HTTP bug.
- Executed `node agents/loop.mjs --check` — Clean loop check pass.

SAFE
