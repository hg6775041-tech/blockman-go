# Changelog — Blockman GO Sandbox

## v1.9-round38 "Blockman GO Sandbox & Mobile UI Polishing" (preview build)

Round 38 release: comprehensive repository cartography, bug hunting, mobile viewport/tap target verification (>=44px touch targets), asset size audit (~45.60 MB total, well under the 100 MB budget), and full QA verification across all game modes (`index.html`, `games.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`).

### Added
- Created round 38 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`, `tnt-tag.html`) — Verified viewport overflow handling, touch controls, and tap target sizes (>=44px) across 360x640, 800x360, and 1600x720 viewports.
- Maintained shipped asset footprint at **45.60 MB**, fully compliant with the 100 MB studio budget.

Round 28 polish and gameplay hardening across core game modes and mobile viewports.

### Added
- `blockman/games.html` quick navigation link added to the top action bar in `blockman/index.html` (alongside mini-game shortcuts `🏃` and `💣`), enabling rapid one-tap return to the games hub.

### Changed
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`) — Verified touch targets, scroll containment, and viewport responsiveness (360x640, 800x360, 1600x720) with minimum ~44px tap target requirements met across all touch controls.
- Maintained asset efficiency and repository footprint at **45.59 MB** total, well within the 100 MB performance budget.

## v1.7-round26 "Blockman Sandbox Refinement" (preview build)

Round 26 bug fixes, UI responsiveness hardening, mobile touch-target optimization, asset and performance auditing, and verification across core game modes.

### Added
- Comprehensive bug hunter reports and verification audit reports under `blockman/`.
- Documented asset distribution, folder footprints, and performance considerations (shipped blockman size maintained at 74 MB, well below the 100 MB budget).

### Changed
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `tnt-tag.html`, `index.html`, `games.html`) — Hardened touch controls, scroll containment (`overscroll-behavior: contain`), and ensured touch tap targets satisfy the >= 44 px minimum constraint across viewports (360x640, 800x360, 1600x720).
- Validated all inline JavaScript and gameplay logic across core game modes with 0 compilation errors.

## v1.6-round11 "Blockman Sandbox Refinement" (preview build)

Round 11 bug fixes, UI responsiveness hardening, mobile touch-target optimization, and asset resolution fixes across core game modes.

### Added
- Created comprehensive bug reproduction guides and verification audit reports under `blockman/`.
- Documented asset distribution, folder footprints, and performance considerations (shipped size maintained at 45.55 MB, well below the 100 MB budget).

### Changed
- `blockman/parkour.html` — Fixed relative skybox cubemap path loading (`sky/nebula/` -> `./sky/nebula/`) for reliable asset resolution under subfolder hosting.
- Responsive mobile layout (`bedwars.html`, `parkour.html`, `index.html`, `games.html`) — Hardened touch controls, scroll containment (`overscroll-behavior: contain`), and ensured touch tap targets satisfy the >= 44 px minimum constraint across viewports (360x640, 800x360, 1600x720).

## v1.2-ui "Stillwater Dusk" (preview build, not deployed)

Visual layer only. No level data, physics, movement, collision, D-pad/jump behaviour or old save keys were changed. The three old keys (`pk_best100`, `pk_sens`, `pk_cur`) keep their format; new UI settings use a new key `pk_ui`.

### Added
- `blockman/parkour/tokens.js` — one tokens file: name, 6 colours, ink, 16 checked contrast pairs, 2 fonts, sizes, spacing, radii, shadow, border, motion, 30 original icons.
- `blockman/parkour/feel.js` — shared motion, WebAudio sound (jump, land, splash, checkpoint, clear, tap, ambient pad) and haptics.
- `blockman/parkour/theme_names.json` — 10 hand-written world names with palettes, star thresholds and the `unlock` setting.
- Fonts in `blockman/fonts/`: `pk-display-600.woff2`, `pk-body-400.woff2`, `pk-body-700.woff2` (OFL, `licenses/`).
- Sky shader (gradient, sun disc, clouds), water shader (muted tones, shallow band, foam, reflection, contact shadow), vertex tint on platforms, fog per world.
- World markers: teal checkpoint ring + post that turns green, amber finish beacon (beam + diamond + rings).
- Screens: loading with real %, error + Retry, Hub with live world flyover, new HUD pill, Pause sheet, Level select (10 worlds, stars bar, locks, long-press best time, virtualised tiles), Level clear (stars, thresholds, difference vs best, "New best" tag, 20-particle burst), Settings (Controls, Graphics, Sound and haptics, Accessibility, About), Credits, Confirm reset, first-run coach (3 steps on level 1).
- Juice: landing dust, water splash, camera shake on long falls, 320 ms fall dip + respawn under 1 s, "Tries N" counter.
- Tools: `tools/ui/contrast-check.mjs`, `tools/ui/layout-checks.js`, `tools/ui/layout-test.mjs`, `tools/ui/difficulty-report.mjs`.
- Docs: `DESIGN.md`, `CREDITS.md`, this changelog, `design/difficulty-report.md`.

### Changed
- `blockman/parkour.html` — rewritten UI and CSS on tokens. All emoji, text arrows, gradient buttons, blur/glass panels and the old start card are gone. New sky/water/tint code. HUD controls use the same images and events, now on a dark backing with a 2 px outline and settings for size (Small/Medium/Large), opacity (35–100 %) and side (Left/Right).
- HUD: top-left one pill (level number, "of 100", world name, timer in tabular numerals, best time, tries). Top-right one 48 px pause button. The old extra buttons (levels, map, respawn, gear, game menu) moved into Pause / Settings.
- Pause stops the timer and skips the physics step.
- Level select shows locks for levels after the next unplayed one (set `"unlock": "all"` in `theme_names.json` to remove locks).
- Settings quality presets: Low = 0.66 render scale, no fog, clouds, particles or water contact shadow; Medium = 1.0 scale, all on; High = up to 1.5 device pixel ratio, all on.

### Fixed by the redesign (audit of the old screens)
- Random palette: yellow title + mint timer + green/blue gradient buttons → one amber accent on one cool neutral palette.
- Default blue→green and yellow→orange gradients, glass cards with blur, 20 px corners → flat fills, radius 8/16, no blur.
- Emoji and text arrows in buttons → original 2 px-stroke SVG icons.
- ALL CAPS headings and mixed font weights → Space Grotesk 600 (display) + Atkinson Hyperlegible 400/700 only.
- Centred card with 4 rows of identical buttons and no hierarchy → one primary action per screen, secondary/tertiary levels.
- Unexplained `☰ 🌍 ↺ ⚙ ←` corner cluster → single pause button.
- Block names used as theme names ("Easy · Lime Concrete") → hand-written world names (`theme_names.json`).
- No error state → error screen with Retry. No real loading value → real percentage.
- Tiny 10.5–11 px text → 12 px minimum.
- Top pill and hint sitting at 10 px edges → safe-area padding everywhere.

### Not built (needs your decision)
- Moving platforms, hazards and collectibles: the map data has none, so there is nothing to style. Nothing was added to levels.
- 150 levels / 15 worlds: the map has 100 levels; the UI shows 100 levels in 10 worlds.
- Level design changes: report only (`design/difficulty-report.md`).
- APK rebuild: not done for this preview; the APK on the site is still the previous build (v1.1-parkour100).

## v1.4-nebula "Nebula Sky pack" (preview build)

Adds the Nebula Sky - Custom Sky (Transparent Version) pack by Sodvic as an optional sky layer. No level data, physics, movement, collision, D-pad/jump behaviour or block textures were changed.

### Added
- `blockman/sky/nebula/` — 512 px cubemap faces (`cubemap_0.png` ... `cubemap_5.png`), `sun.png`, `clouds.png`, `NOTICE.txt`.
- Settings → Graphics → **Nebula sky pack** switch (on by default, saved in `pk_ui` as `nebulaSky`). Off restores the default gradient sky, procedural sun and clouds.
- Sky shader samples the cubemap as an alpha overlay over the default sky (transparent version), and an additive sun sprite uses `sun.png`. Procedural clouds are off while the pack is on (pack cloud texture is fully transparent).
- Water, fog, lighting, block textures, UI and controls are unchanged.
- Version: `1.4-nebula` (APK versionCode 5, versionName `1.4-nebula`).

### Licence note
Nebula Sky is third-party work, **All Rights Reserved** by Sodvic. It is bundled at the project owner's request. Public APK/site distribution needs permission from the author. See `CREDITS.md` and `blockman/sky/nebula/NOTICE.txt`.

## v1.5-bedwars "BedWars 4v4" (APK versionCode 6)

Adds a BedWars prototype on the Elves War 4v4 map, plus a game menu that opens Parkour or BedWars.

### Added
- `blockman/bedwars.html` — BedWars 4v4: Blue team (player) vs Red, Green and Yellow bots. Real map from `Elves War4v4 - 8v8` (Anvil world converted to `blockman/bedwars/world.json` with the scripts in `tools/bedwars/`).
- D-pad and jump button from the Parkour controls; HIT button breaks beds and attacks; SHOP buys wool, stone sword, iron armor and apple; iron and gold generators; bots walk and auto-bridge from their islands; win when all 3 enemy beds break and all bots fall, lose when the Blue bed breaks and the player dies.
- `blockman/games.html` — offline game menu with SVG icons. Parkour and BedWars "Exit to game menu" buttons now open it.
- APK: `assets/www/bedwars.html`, `assets/www/bedwars/world.json`; the WebView starts at `index.html` (game menu) and Back returns to the menu.
- Site: download page lists BedWars, new APK and BedWars screenshots; `artifacts/ui/bedwars-*.png`.
