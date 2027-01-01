# AI-2 Bug Hunter Report

## Bugs Found

### 1. Insecure HTTP URLs in Template Configuration
- **Title**: Insecure HTTP URLs in `modelRes.json`
- **Severity**: P0
- **Owner**: AI-5
- **Where**: `blockman/blockman-go-map-template/modelRes.json:2`
- **Repro**: `node blockman/ai2-repro-insecure-http.js`
- **Expected**: All URLs should use `https` to ensure secure asset loading.
- **Actual**: `http://static.sandboxol.com/...` is used.
- **Confidence**: High

### 2. TexturePacker App URLs in JSON files
- **Title**: Insecure HTTP URLs in TexturePacker metadata
- **Severity**: P2
- **Owner**: AI-5
- **Where**: Multiple `blockman/gui/imageset/*.json` files.
- **Repro**: `grep "http://www.texturepacker.com" blockman/gui/imageset/*.json`
- **Expected**: These should be `https` or removed as they are just metadata.
- **Actual**: `http://www.texturepacker.com` is used.
- **Confidence**: High

SAFE
