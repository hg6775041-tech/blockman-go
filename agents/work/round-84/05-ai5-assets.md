# AI-5 Assets & Performance — Round 84

The asset audit for Round 84 is complete. The total repository size remains stable at ~74 MB, well within the 100 MB budget.

## Size table

| Folder | Size | Status |
| :--- | :--- | :--- |
| `blockman/` | 74 MB | Total |
| `blockman/gui/` | 23 MB | Shipped (UI Atlases) |
| `blockman/blockman-go-map-template/` | 30 MB | **Excluded from production** |
| `blockman/textures/` | 5.5 MB | Shipped |
| `blockman/sky/` | 4.2 MB | Shipped |

## Perf findings
- **Texture Memory**: Large UI atlas PNGs (`rune.png` 1.5 MB, `gameloading.png` 1.3 MB, `box.png` 1.2 MB) are the primary contributors to GPU memory pressure on mobile.
- **Optimization**: These are currently referenced by `rune.json`, `gameloading.json`, and `box.json`. Future work could involve converting these to WebP or splitting them into smaller, demand-loaded textures to reduce initial memory footprint.

## Safe deletions/compressions
- **`blockman/blockman-go-map-template/`**: Confirmed unreferenced by runtime code. It is safe to exclude this directory from production APK/web bundles.
- **`blockman/download/`**: Contains `index.html` which provides a necessary fallback for APK download links. Do not delete.

## Open risks
- The `blockman/gui/` folder is the largest shipped asset component. Any further UI additions should be strictly audited for atlas size to prevent exceeding the 100 MB limit.

## Checks
- `du -sh blockman/` -> 74 MB.
- `grep -r "blockman-go-map-template" blockman/` -> No runtime references found.
- `ls -lS blockman/gui/imageset` -> Confirmed large atlas files.

SAFE
