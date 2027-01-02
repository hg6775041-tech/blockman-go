# AI-5 Assets & Performance — Round 104

# AI-5 — Assets & Performance Report

## Size table
| Folder | Size (MB) | Notes |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total shipped size (within 100 MB limit) |
| `blockman/blockman-go-map-template/` | 30 MB | Template assets (should be excluded from production) |
| `blockman/gui/` | 23 MB | UI atlases and images |
| `blockman/textures/` | 5.5 MB | 877 textures |

## Perf findings
- **Texture Memory:** 877 textures in `blockman/textures/` is high for a mobile web game. Many are small, but they contribute to draw call overhead.
- **Template Assets:** The `blockman-go-map-template/` folder (30 MB) is currently included in the repo. This should be excluded from the final APK/build to save significant space.
- **HTTP/HTTPS:** Fixed insecure URLs in `modelRes.json`.

## Safe deletions/compressions
- **Action Taken:** Updated `blockman/blockman-go-map-template/modelRes.json` to use `https://` instead of `http://`.
- **Recommendation:** Exclude `blockman/blockman-go-map-template/` from the final production build distribution.

## Open risks
- **Missing Assets:** `blockman/music/` is still missing, which may cause silent failures or 404s if the engine attempts to load background music.
- **Asset Bloat:** The `gui/` folder is quite large (23 MB). Further audit of unused GUI elements is recommended for future rounds.

## Changes
- `blockman/blockman-go-map-template/modelRes.json`: Updated 3 URLs from `http://` to `https://`.

## Checks
- `du -sh blockman/`: Confirmed total size is 74 MB.
- `grep -r "http://" blockman/`: Verified no remaining insecure HTTP links in the template config.

SAFE
