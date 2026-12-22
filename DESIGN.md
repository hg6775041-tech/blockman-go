# DESIGN.md — "Stillwater Dusk"

The look of the Parkour interface. One calm palette, two local fonts, one motion rule, one icon set. Every screen uses the tokens in `blockman/parkour/tokens.js` through CSS variables. Do not hard-code colours, sizes or timings in a new screen.

## 1. Identity

**Stillwater Dusk** — a quiet evening palette: deep pine-slate surfaces, warm paper text, one amber accent, soft teal for links and world names. Flat fills only. No glass, no blur, no gradients on buttons, no huge corner radii.

## 2. Colour (exactly six palette colours + ink)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#101A1C` | Background of every screen and sheet |
| `--surface` | `#1C2B2E` | Panels, tiles, secondary buttons |
| `--primary` | `#F2B45C` | The one filled accent: primary button, stars, current tile border, HUD highlight |
| `--secondary` | `#74BDB4` | World name in HUD, links, progress bar fill, sliders, focus ring |
| `--success` | `#8FD694` | "New best" tag, negative time difference, claimed checkpoint |
| `--danger` | `#EE8175` | Danger button, exit text, reset |

Ink (not part of the six): `--text #F3EFE6`, `--muted #A7B6B2`, `--on-accent #1D1509`, `--line rgba(243,239,230,.16)`, `--line-strong rgba(243,239,230,.34)`, `--scrim rgba(10,17,19,.80)`, `--hud-surface rgba(22,35,38,.92)`.

All 16 text/background pairs pass 4.5:1. Run `node tools/ui/contrast-check.mjs` after any colour change.

## 3. Type

- Display: **Space Grotesk 600** (`PK Display`) — titles, big numbers, timer, tile numbers, stars count. Always `font-variant-numeric: tabular-nums` for times.
- Body: **Atkinson Hyperlegible 400 and 700** (`PK Body`) — everything else. 700 for buttons, row names, captions.
- Scale: 12, 14, 16, 20, 28, 40 px. Nothing below 12 px. Screen titles are 28, sheet/dialog titles 20, big timer 40, HUD level number 28 (40 with "Large HUD text").
- No ALL CAPS. No emoji. No text arrows: use an icon.

## 4. Space, shape, depth

- Spacing scale: 4, 8, 12, 16, 24, 32 px.
- Radii: only 8 and 16 px (`--r-sm`, `--r-md`). Buttons 8, panels/pills/sheets 16, world colour chips 8.
- One shadow: `0 8px 24px rgba(0,0,0,.35)`. One border: `1px solid rgba(243,239,230,.16)`.
- No `backdrop-filter`, no blur, no glass.

## 5. Icons

`window.PKIcon(name, size)` in `tokens.js`. 24 px grid, 2 px stroke, round caps and joins, `currentColor`. Icons in HTML are written as `<span data-icon="name" data-size="24"></span>` and filled at boot. To add an icon, add one entry to `ICONS` with the same rules. Every icon-only button has `aria-label`.

## 6. Buttons and controls

| Class | Look | Rule |
|---|---|---|
| `.btn--primary` | filled `--primary`, ink `--on-accent` | **Once per screen** |
| `.btn--secondary` | `--surface` fill + 1 px outline | Normal choices |
| `.btn--tertiary` | text only | Light actions, "Skip hints", Retry/Levels on clear |
| `.btn--danger` / `.btn--dangerline` | filled / outline danger | Reset progress, Exit |

Minimum height 48 px (`--tap`). States: hover = small tone shift, active = 1 px down, disabled = 45 % opacity, focus-visible = 2 px secondary outline. No bounce, no scale pop.

## 7. Motion

`blockman/parkour/feel.js`: `Feel.show(el)` / `Feel.hide(el)` / `Feel.hideNow(el)`.
Enter: opacity + 8 px rise, 180 ms ease-out `cubic-bezier(.2,.7,.3,1)`. Exit: 150–180 ms ease-in. Sheets slide 16 px. No bounce, wobble or overshoot. A screen is `<section class="screen" hidden>`; it gets `.is-open` when shown. `prefers-reduced-motion` sets the default of the reduced-motion switch; when on, all durations are 0 and screen shake and the clear burst are off.

## 8. Layout and safe areas

- Landscape only. Portrait phones (≤ 700 px wide) get a "turn your phone sideways" screen.
- `:root` defines `--sat/--sar/--sab/--sal` from `env(safe-area-inset-*)`. Full-screen overlays use them as padding. `.scroll` keeps its scroll clip above the bottom inset with `margin-bottom: calc(8px + var(--sab))`. The 3D canvas always fills the whole viewport (`#game` fixed inset 0) — never put a border or black strip on it.
- Top bar pattern: back icon button (48) + 20 px title + optional meta on the right.
- Long lists scroll inside `.scroll` (max width 920 px, centred). Settings sections max width 760 px.
- HUD top band (pill + pause + optional FPS) must stay under 18 % of viewport height at 800×360 and up. Media query `max-height: 460px` holds the compact variants.

## 9. Screens

| Screen | One primary action | Notes |
|---|---|---|
| Loading | — | Real percentage from the `world.json` download + build steps. Failure shows the error state with Retry. |
| Hub (`#hub`) | Continue level N | Left flat panel over the live world flyover. Levels, Settings tertiary; Explore the map world and credits in the footer. |
| HUD (`#hud`) | — | Top-left pill: level number + "of 100", world name (≤18 chars, from `theme_names.json`), timer and best time. Top-right: one pause button. Controls: unchanged D-pad and jump images on a dark backing with a 2 px outline. Hints are a short caption that fades. First-run coach is three steps on level 1 only, remembered in `pk_ui.firstRunDone`. |
| Pause (`#pause`) | Resume | Right sheet. Restart, Settings, Levels, Home, Exit. Tap the scrim or Esc closes. Pausing stops the timer. |
| Level select (`#levels`) | tile tap | 10 worlds × 10 levels. Header: colour chip, name, range, stars bar. Tiles 72 px tall (56 px on short screens): number + 3 stars, lock icon for locked, amber border + "Now" tag for current. Long-press/right-click shows best time and star thresholds. Only worlds near the viewport render their tiles. |
| Level clear (`#clear`) | Next level | Stars with thresholds, big time, difference vs best (success or muted), small "New best" tag, 20-particle burst, sound, haptic. Retry and Levels are tertiary. |
| Settings (`#settings`) | — | Controls, Graphics, Sound and haptics, Accessibility, About. Switches are 52×48, sliders 160×48, segmented buttons ≥48. Reset progress asks first. |
| Credits / Confirm | Close / Cancel | Small dialog panels over the scrim. |
| Fall | — | No popup. Dark dip for 320 ms, respawn at checkpoint, attempt counter shown as "Tries N" in the HUD pill. Splash particles + sound on water. |

## 10. World look

- **Sky**: sphere shader with a vertical gradient (per-world `skyTop`/`skyBottom`), sun disc + glow, four-octave code clouds. Follows the camera. Low quality turns clouds off.
- **Water**: single plane shader. Muted `waterDeep`/`waterShallow`, shallow band near platform edges, moving foam line, sky reflection by Fresnel, sun glint, contact shadow under platforms. A 256×256 mask canvas is rebuilt per level from the block columns. Low quality turns the contact shadow off.
- **Platforms**: block textures unchanged. Vertex colour tint: top ×1.07, side top vertices ×1.00, side bottom ×0.76, bottom ×0.55, per-block variation ×0.95–1.03.
- **Fog**: per-world colour between sky bottom and sky top; 45→135 in levels, 70→260 in the map world. Low quality removes fog.
- **Markers**: checkpoint = low teal ring pair + post with round knob (turns green when claimed). Finish = tall amber beam + floating diamond + double ring. No unexplained squares.
- **Worlds**: 10 worlds of 10 levels from `blockman/parkour/theme_names.json` (names, colour, sky, sun, water, light). Levels never change with a rename.

## 11. Audio and haptics

All in `feel.js`: `Feel.sfx('jump'|'land'|'splash'|'checkpoint'|'clear'|'tap')`, `Feel.haptic('land'|'splash'|'checkpoint'|'clear')`, `Feel.startMusic()` / `stopMusic()`. Volume, mute and vibration switch live in Settings. Audio unlocks on the first tap or key press.

## 12. Storage keys

| Key | Content | Status |
|---|---|---|
| `pk_best100` | `{level: ms}` best times | unchanged format |
| `pk_sens` | look sensitivity | unchanged |
| `pk_cur` | last level | unchanged |
| `pk_ui` | new: pad size/opacity/side, quality, fps, music, sfx, mute, haptics, reduced motion, large HUD, first-run done | new |

## 13. Adding a screen (checklist)

1. `<section id="x" class="screen" hidden aria-label="…">` with a `.topbar` or `.panel`.
2. Open with `Feel.show($('x'))`, close with `Feel.hide($('x'))`; add it to `SCREENS` and to the Esc handler.
3. One primary button only. 48 px targets. Icons via `data-icon`.
4. Use tokens only. Run `node tools/ui/contrast-check.mjs` and `node tools/ui/layout-test.mjs`.
