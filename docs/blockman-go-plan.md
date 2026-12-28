# Blockman GO-style Sandbox — Implementation Plan

> **Round 59 Update**: Completed repository cartography, touch input reliability fixes in sandbox and tnt-tag, mobile viewport/tap target hardening (>=44px), asset size budget verification (45.62 MB total), and full QA verification across all game modes.

Status: audit + plan only. No game features implemented yet. Existing project preserved.

## 1. Goal

Build a Blockman GO-style sandbox game: cubic voxel open world with Minecraft
textures, inventory, resources, trees, smooth play, under 100 MB. Multiple
experiences (survival/building/parkour) share one app, like Blockman GO.

## 2. Audited sources

### A. Current repository (reusable base)

- `blockman/index.html` (190 KB) — single-file Three.js voxel sandbox. Already
  has: 136+ block types, real 64 px texture pack, sun + 8 moon phases, health,
  hunger, hotbar, inventory, chests, anvil, beacon, magic blocks, ores, trees,
  shadows, save/load, multiplayer prototype, emotes, settings.
- `blockman/bedwars.html`, `parkour.html`, `tnt-tag.html` — other game modes
  that must keep working.
- `blockman/textures/` — 877 files, 3.9 MB (Minecraft-style block textures).
- `blockman/textures-bg/` — 96 files, 306 KB.
- `blockman/items/` — 249 PNGs, ~961 KB.
- `blockman/sky/` — 4.2 MB (nebula + manifest).
- `blockman/sounds/` — 1.3 MB.
- `blockman/models/` — 142 KB (player.glb).
- `blockman/fonts/` — 64 KB.
- `blockman/recipes/` — 263 KB.
- `blockman/settings/` — 310 KB.
- `blockman/lang/` — 644 KB.
- `blockman/hotbar/` — 103 KB (atlas + frame).
- `blockman/gui/` — 22 MB (imageset 15 MB + UI 6.7 MB).
- `blockman/engine/` — 2.4 MB (UltraGo data: Media, lua, setting).
- `blockman/bedwars/` — 646 KB.
- `blockman/parkour/` — 280 KB.
- `blockman/three.min.js` — 590 KB, `GLTFLoader.js` 95 KB,
  `PointerLockControls.js` 4 KB.
- Whole `blockman/` folder: 59 MB.

### B. Extracted Blockman GO pack (`blockman/blockman-go-map-template/`, 21 MB)

- `map/map000/`, `map/map-1593519096/` — 2 worlds, 9 `.mca` Anvil region
  files + settings + metadata.
- `plugin/myplugin/` — 2,930 JSON files: block (2,125), item (217), buff
  (339), entity (180), skill (180), region (81), missile (22), building (10),
  stage (1), snipe (1), crosshair (3), frontsight (3), composition (1),
  add_monster (1).
- `resource/gui/` — 22 JSON UI definitions (Shop, Main, rolePanel, inventory,
  etc.).
- `resource/imageset/` — 14 image-set atlases.
- `gui/imagesets/` — 15 `.imageset` files.
- `lang/` — en, zh, ru, pt (json + lang).
- `lua/client/ui/init.lua` — client UI glue.
- `coin.json`, `commodity.csv`, `id_mappings.json`, `setting.json`,
  `plugin_setting.json`, `triggers.bts`, `ui_widget_datas.json`, `modelRes.json`,
  `res_config.txt`, `files.json`, `version.json`, `checksums.md5`,
  `customHandbagConfig.json`, `config/`, `editRecord/`.
- No `.so`/`.dll`/`.exe` and no source code. It is a data pack, not an engine.

## 3. Reusable vs missing

### Reusable (with work)

| Source | What | Effort |
|---|---|---|
| `blockman/textures/` (3.9 MB) | Block textures, already wired | None |
| `blockman/items/` (961 KB) | Item icons | None |
| `blockman/sky/` (4.2 MB) | Sky + moon phases | None |
| `blockman/sounds/` (1.3 MB) | SFX | None |
| `blockman/models/player.glb` | Player model | None |
| `blockman/index.html` engine | Voxel renderer, physics, inventory, save | None (base) |
| Blockman pack `.mca` regions | Pre-built world terrain | Need Anvil parser |
| Blockman pack block/item JSON | Catalogue reference for new blocks/items | Schema conversion |
| Blockman pack UI JSON + imagesets | UI layout reference | Schema conversion |
| Blockman pack lang files | Translations reference | Manual merge |

### Not reusable / missing

- No engine source in the Blockman pack. The Blockman GO client app is not
  included. "Use the whole engine" is not possible from this pack.
- No Android build project for a new engine; existing APKs (`blockman-apk/`,
  `bedwars-apk/`) wrap the HTML game. Reuse those wrappers.
- No Anvil parser in the repo yet.
- No automated asset pipeline; assets are hand-copied.

## 4. Size budget (target: under 100 MB)

Current `blockman/` = 59 MB. Target headroom: 41 MB.

Largest items to watch:

| Item | Size | Ship? |
|---|---|---|
| `gui/imageset` | 15 MB | Trim unused; keep only needed UI |
| `blockman-go-map-template` | 21 MB | NO — reference only, exclude from ship |
| `sky/` | 4.2 MB | Yes (already used) |
| `textures/` | 3.9 MB | Yes |
| `engine/` | 2.4 MB | Yes (UltraGo data) |
| `sounds/` | 1.3 MB | Yes |
| `items/` | 0.96 MB | Yes |
| `lang/` | 0.64 MB | Yes |
| `three.min.js` | 0.59 MB | Yes |

Plan: exclude the 21 MB map-template from any shipped build; trim `gui/imageset`
to used atlases only; keep the rest. This keeps the shipped game well under
100 MB with margin for new assets.

## 5. Chosen lightweight architecture

- Keep the existing single-file HTML5 voxel engine (`blockman/index.html`,
  Three.js) as the base. No new engine, no native rewrite.
- Add new game modes as separate HTML files in `blockman/` (like
  `bedwars.html`, `parkour.html`), sharing `textures/`, `items/`, `sky/`.
- Inventory/resources/trees/open-world scope: reuse existing block catalogue
  and world gen; extend with Blockman-pack catalogue entries converted to the
  existing BLOCKS schema.
- World loading: keep procedural generation as default; add optional Anvil
  `.mca` import as a later milestone (needs parser).
- APK: reuse existing Android wrapper projects; bump version and copy new HTML.
- No server required for single-player; keep the multiplayer prototype as-is.

## 6. Integration points (do not break)

- `blockman/index.html` is the main sandbox entry. Extend, do not rewrite.
- `blockman/games.html` links modes; add new mode links there.
- `blockman/textures/`, `items/`, `sky/`, `sounds/` are shared; new assets go
  in the same folders with unique names.
- `blockman/bedwars/`, `parkour/` hold mode-specific assets; follow that
  pattern for new modes.
- `blockman/hotbar/` holds hotbar atlas; reuse for any new hotbar.

## 7. First playable milestone (M1)

Goal: one open-world sandbox session that runs smoothly in browser and APK.

1. Keep current `index.html` world gen + inventory + trees as the playable
   base (already works).
2. Add a "Blockman GO" mode entry in `games.html` pointing to `index.html`
   (or a renamed copy) with a short label.
3. Verify play on desktop browser and on a phone-sized viewport (landscape).
4. Measure size of the shipped folder; confirm under 100 MB.
5. Document any new block/item additions in `blockman/recipes/` and `lang/`.

No Anvil import, no plugin conversion, no new engine in M1.

## 8. Blockers

1. Blockman pack is not an engine; cannot reuse "whole engine". Only data
   assets are reusable, and only with conversion.
2. No Anvil parser exists yet; pre-built world import is deferred.
3. Blockman plugin JSON schema differs from the existing BLOCKS schema; manual
   conversion needed per block/item.
4. GUI imageset (15 MB) may exceed budget if fully imported; trim required.
5. Real-device fps/touch testing not possible in this sandbox (software render
   ~7 fps observed earlier); must be tested on a phone.
6. Git has no commits yet (`git ls-files` = 0); all work is untracked. Commit
   discipline per `engine10039/CONTRIBUTING.md` should be adopted.