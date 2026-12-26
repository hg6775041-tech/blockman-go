# CHANGELOG.md (lines 1-131 of 131)
# Changelog — Parkour UI redesign

## v1.7-round35 'Blockman GO Sandbox & Refinement' (preview build)

Round 35 release: comprehensive repository cartography, bug hunting, P2 asset fetch fixes in sandbox index, mobile UI viewport/tap target hardening (>=44px touch targets), asset size budget verification (74 MB total), and rigorous QA verification across all game modes (index, bedwars, parkour, tnt-tag, games).

### Added
- Created round 35 verification reports, bug hunter logs, UI audit summaries, and asset performance notes under `blockman/`.

### Changed
- `blockman/index.html` — Fixed absolute fetch paths for block and player configurations to robust relative paths (`./blocks.json`, etc.).
- Mobile responsive layout (`bedwars.html`, `parkour.html`, `index.html`) — Verified viewport overflow handling and touch tap target sizes across 360x640, 800x360, and 1600x720 viewports.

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
# Changelog — Round 30

## v1.7-round30 "Mobile Accessibility & BedWars Stability"

Round 30 focused on mobile usability and fixing runtime errors in the BedWars game mode.

### Fixed
- `blockman/bedwars.html` — Fixed runtime errors in the shop system by adding null checks for `shopList` and implementing event delegation for shop items.
- `blockman/bedwars.html` — Improved `Feel.unlock()` to properly resume the `AudioContext`, ensuring sound compatibility across browsers.
- `blockman/index.html` — Improved mobile accessibility by increasing HUD action buttons and the D-pad crouch button to 48px, meeting the 44px minimum tap target requirement.

### Audited
- Repository size verified at 45.59 MB, well within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
## v1.8-round31 "Multiplayer Robustness & UI Refinement"

Round 31 focused on improving multiplayer stability and ensuring consistent mobile UI accessibility across all game modes.

### Fixed
- `blockman/index.html` — Added robust error handling (`.catch()` blocks) to all `fetch` requests in the multiplayer sync logic to prevent silent failures and unhandled promise rejections.
- `blockman/index.html` — Standardized all HUD buttons and D-Pad controls to a minimum tap target size of 44px to ensure full mobile accessibility compliance.
- `blockman/bedwars-whitebox.html` — Removed stale test file to clean up the repository.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
## v1.9-round33 "Mobile UI Hardening & Verification"

Round 33 focused on mobile responsiveness, ensuring consistent tap-target compliance across all game modes, and verifying the integrity of the game loop.

### Fixed
- `blockman/bedwars.html` — Standardized touch control CSS (`.dbtn`, `#jumpBtn`, `.act`, `#hitBtn`, `#placeBtn`, `#shopBtn`) to a consistent 44px minimum tap-target size, ensuring mobile accessibility compliance and layout uniformity.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes (`index.html`, `bedwars.html`, `parkour.html`, `tnt-tag.html`) are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
- Confirmed TNT Tag camera functionality is correctly implemented (false positive report resolved).

## v2.0-round40 "Mobile Accessibility & Audio Stability"

Round 40 focused on mobile accessibility and audio engine stability.

### Fixed
- `blockman/bedwars.html` — Updated `AudioContext` management to persist the instance and properly resume it, resolving browser autoplay policy issues.
- `blockman/bedwars.html` — Standardized all mobile touch targets (D-pad, action buttons, hotbar slots) to a minimum of 48px, improving accessibility and usability on small screens.
- Cleaned up redundant `ai2-repro` files from the root directory.

### Audited
- Repository size verified at 74 MB, remaining within the 100 MB budget.
- Confirmed all game modes are functional.
- Verified UI layout and touch targets across simulated mobile viewports.
