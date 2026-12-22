/* BlockWorld GO Parkour — design tokens ("Stillwater Dusk").
 * One source of truth for colours, type, scale, motion and icons.
 * Browser: injects CSS custom properties into :root and exposes window.PK_TOKENS / window.PKIcon.
 * Node: require() this file for the contrast test and the report scripts.
 */
(function (root) {
  'use strict';

  var T = {
    identity: 'Stillwater Dusk',
    version: '1.4-nebula',

    /* Exactly six palette colours. */
    colors: {
      bg: '#101A1C',        // background
      surface: '#1C2B2E',   // surface
      primary: '#F2B45C',   // primary accent (warm amber)
      secondary: '#74BDB4', // secondary accent (soft teal)
      success: '#8FD694',   // success
      danger: '#EE8175'     // danger
    },

    /* Text and line colours (not part of the six). */
    ink: {
      text: '#F3EFE6',
      muted: '#A7B6B2',
      onAccent: '#1D1509',
      line: 'rgba(243,239,230,0.16)',
      lineStrong: 'rgba(243,239,230,0.34)',
      scrim: 'rgba(10,17,19,0.80)',
      hudSurface: 'rgba(22,35,38,0.92)'
    },

    /* Pairs checked by tools/ui/contrast-check.mjs (need 4.5:1 or more). */
    textPairs: [
      ['ink.text', 'colors.bg', 'Body text on background'],
      ['ink.text', 'colors.surface', 'Body text on surface'],
      ['ink.muted', 'colors.bg', 'Muted text on background'],
      ['ink.muted', 'colors.surface', 'Muted text on surface'],
      ['ink.onAccent', 'colors.primary', 'Text on primary button'],
      ['colors.bg', 'colors.secondary', 'Text on secondary fill'],
      ['colors.success', 'colors.surface', 'Success text on surface'],
      ['colors.success', 'colors.bg', 'Success text on background'],
      ['ink.onAccent', 'colors.success', 'Text on success fill'],
      ['colors.danger', 'colors.surface', 'Danger text on surface'],
      ['ink.onAccent', 'colors.danger', 'Text on danger fill'],
      ['colors.primary', 'colors.bg', 'Primary text on background'],
      ['colors.primary', 'colors.surface', 'Primary text on surface'],
      ['colors.secondary', 'colors.bg', 'Secondary text on background'],
      ['colors.secondary', 'colors.surface', 'Secondary text on surface'],
      ['colors.bg', 'ink.text', 'Background text on light panel']
    ],

    /* Two bundled fonts (OFL, see CREDITS.md). */
    fonts: {
      display: "'PK Display', 'Trebuchet MS', sans-serif",
      body: "'PK Body', 'Verdana', sans-serif",
      displayWeight: 600,
      bodyWeights: [400, 700]
    },

    /* Type scale (px). */
    sizes: [12, 14, 16, 20, 28, 40],

    /* Spacing scale (px). */
    space: [4, 8, 12, 16, 24, 32],

    /* Radii (px): two values only. */
    radius: { sm: 8, md: 16 },

    /* One shadow, one border. */
    shadow: '0 8px 24px rgba(0,0,0,0.35)',
    border: '1px solid rgba(243,239,230,0.16)',

    /* Motion: 150-220 ms, ease-out in, ease-in out. No bounce. */
    motion: {
      fast: 150,
      base: 180,
      slow: 220,
      easeOut: 'cubic-bezier(0.2,0.7,0.3,1)',
      easeIn: 'cubic-bezier(0.5,0,0.9,0.4)'
    },

    /* Minimum tap target (px). */
    tap: 48
  };

  /* Icon set: custom 24 px grid, 2 px stroke, round caps and joins. */
  var ICONS = {
    pause: '<path d="M8 5v14M16 5v14"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    levels: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    home: '<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    retry: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    star: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
    starFill: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
    volume: '<path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    vibrate: '<rect x="8" y="5" width="8" height="14" rx="2"/><path d="M4 9v6M20 9v6"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>',
    gauge: '<path d="M4 18a8 8 0 1 1 16 0M12 14l4-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.6"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
    skip: '<path d="M6 5l9 7-9 7zM18 5v14"/>',
    flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    move: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
    jump: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    rotate: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M4 8a8 8 0 0 1 2-4M20 16a8 8 0 0 1-2 4"/>'
  };

  function icon(name, size, extra) {
    var s = size || 24;
    return '<svg class="ic' + (extra ? ' ' + extra : '') + '" width="' + s + '" height="' + s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (ICONS[name] || '') + '</svg>';
  }

  /* Inject CSS variables when running in a browser. */
  if (typeof document !== 'undefined' && document.documentElement) {
    var st = document.documentElement.style;
    var c = T.colors, k = T.ink, m = T.motion;
    st.setProperty('--bg', c.bg); st.setProperty('--surface', c.surface);
    st.setProperty('--primary', c.primary); st.setProperty('--secondary', c.secondary);
    st.setProperty('--success', c.success); st.setProperty('--danger', c.danger);
    st.setProperty('--text', k.text); st.setProperty('--muted', k.muted);
    st.setProperty('--on-accent', k.onAccent); st.setProperty('--line', k.line);
    st.setProperty('--line-strong', k.lineStrong); st.setProperty('--scrim', k.scrim);
    st.setProperty('--hud-surface', k.hudSurface);
    st.setProperty('--font-display', T.fonts.display); st.setProperty('--font-body', T.fonts.body);
    st.setProperty('--r-sm', T.radius.sm + 'px'); st.setProperty('--r-md', T.radius.md + 'px');
    st.setProperty('--shadow', T.shadow); st.setProperty('--border', T.border);
    st.setProperty('--dur-fast', m.fast + 'ms'); st.setProperty('--dur-base', m.base + 'ms'); st.setProperty('--dur-slow', m.slow + 'ms');
    st.setProperty('--ease-out', m.easeOut); st.setProperty('--ease-in', m.easeIn);
    st.setProperty('--tap', T.tap + 'px');
  }

  root.PK_TOKENS = T;
  root.PKIcon = icon;
  root.PK_ICONS = ICONS;
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
})(typeof window !== 'undefined' ? window : globalThis);
