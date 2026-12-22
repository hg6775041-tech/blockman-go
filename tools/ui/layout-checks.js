/* BlockWorld GO Parkour — in-page layout checks.
 * Loaded into the page (addScriptTag) and called as window.PKLayoutCheck(name).
 * Returns { ok, issues:[], stats:{...} }. Used by tools/ui/layout-test.mjs.
 *
 * Only the top layer is checked: the loading/error box when visible, otherwise the
 * open screen with the highest z-index (dialog over settings over pause over HUD),
 * otherwise the whole page. Elements clipped away by a scroll container are ignored.
 */
(function () {
  'use strict';
  var EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;

  function style(el) { return getComputedStyle(el); }
  function vis(el) {
    if (!el || el.hidden) return false;
    var s = style(el);
    if (s.display === 'none' || s.visibility === 'hidden') return false;
    if (parseFloat(s.opacity) === 0) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function label(el) {
    return (el.id ? '#' + el.id : el.tagName.toLowerCase()) + (el.getAttribute('aria-label') ? ' "' + el.getAttribute('aria-label') + '"' : '') + (el.textContent ? ' "' + el.textContent.trim().slice(0, 18) + '"' : '');
  }
  function inter(a, b) {
    var x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
    var y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    return x > 1 && y > 1 ? x * y : 0;
  }
  /* Visible part of an element after clipping by scroll/hidden ancestors. */
  function clipRect(el) {
    var r = el.getBoundingClientRect();
    var box = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    var p = el.parentElement;
    while (p && p !== document.documentElement && p !== document.body) {
      var s = style(p);
      if (/(auto|scroll|hidden|clip)/.test(s.overflowX + ' ' + s.overflowY)) {
        var pr = p.getBoundingClientRect();
        box.left = Math.max(box.left, pr.left); box.top = Math.max(box.top, pr.top);
        box.right = Math.min(box.right, pr.right); box.bottom = Math.min(box.bottom, pr.bottom);
      }
      p = p.parentElement;
    }
    box.w = Math.max(0, box.right - box.left); box.h = Math.max(0, box.bottom - box.top);
    return box;
  }
  function topScope() {
    var loading = document.getElementById('loading');
    if (loading && !loading.hidden) return loading;
    var open = [].slice.call(document.querySelectorAll('.screen.is-open')).filter(function (e) { return !e.hidden; });
    var best = null, bz = -1;
    open.forEach(function (e) { var z = parseInt(style(e).zIndex, 10) || 0; if (z >= bz) { bz = z; best = e; } });
    return best || document.body;
  }

  window.PKLayoutCheck = function (stateName) {
    var vw = innerWidth, vh = innerHeight, cs = style(document.documentElement);
    var safe = { t: parseFloat(cs.getPropertyValue('--sat')) || 0, r: parseFloat(cs.getPropertyValue('--sar')) || 0, b: parseFloat(cs.getPropertyValue('--sab')) || 0, l: parseFloat(cs.getPropertyValue('--sal')) || 0 };
    var issues = [];
    function bad(rule, msg) { issues.push(rule + ': ' + msg); }
    var scope = topScope();

    /* 1. no horizontal scroll */
    if (document.documentElement.scrollWidth > vw + 1 || document.body.scrollWidth > vw + 1) bad('scroll', 'horizontal overflow ' + document.documentElement.scrollWidth + ' > ' + vw);

    /* 2. canvas fills the whole viewport (no black strips) */
    var cv = document.querySelector('#game canvas');
    if (cv) { var cr = cv.getBoundingClientRect(); if (Math.abs(cr.left) > 0.5 || Math.abs(cr.top) > 0.5 || Math.abs(cr.width - vw) > 0.5 || Math.abs(cr.height - vh) > 0.5) bad('canvas', 'canvas ' + [cr.left, cr.top, cr.width, cr.height].map(Math.round) + ' != 0,0,' + vw + ',' + vh); }

    /* 3. tap targets + safe area + text size (visible elements in the top layer only) */
    var inter_el = [].slice.call(scope.querySelectorAll('button, a[href], input, [role="switch"]')).filter(vis);
    var minTap = 999, minFont = 999;
    inter_el.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var w = Math.round(r.width), h = Math.round(r.height);
      if (w < 48 || h < 48) bad('tap', label(el) + ' is ' + w + 'x' + h);
      minTap = Math.min(minTap, w, h);
      var b = clipRect(el);
      if (b.w < 2 || b.h < 2) return; /* scrolled or clipped away */
      if (b.left < safe.l - 0.5 || b.top < safe.t - 0.5 || b.right > vw - safe.r + 0.5 || b.bottom > vh - safe.b + 0.5) {
        bad('safe', label(el) + ' rect ' + [b.left, b.top, b.right, b.bottom].map(Math.round) + ' outside safe box ' + [safe.l, safe.t, vw - safe.r, vh - safe.b].map(Math.round));
      }
      var fs = parseFloat(style(el).fontSize);
      if (el.textContent.trim() && fs < 12) bad('font', label(el) + ' font-size ' + fs + 'px');
    });
    [].slice.call(scope.querySelectorAll('body *')).forEach(function (el) { /* placeholder to keep scope shape */ });
    [].slice.call(scope.querySelectorAll('*')).forEach(function (el) {
      if (!vis(el)) return;
      var own = [].slice.call(el.childNodes).some(function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      if (!own) return;
      var s = style(el); var fs = parseFloat(s.fontSize);
      if (fs < minFont) minFont = fs;
      if (fs < 12) bad('font', label(el) + ' text ' + fs + 'px');
      /* 4. text clipping: overflow hidden without ellipsis, or visible overflow wider than box */
      if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) {
        var hides = s.overflowX === 'hidden' || s.overflowX === 'clip';
        if (!(hides && s.textOverflow === 'ellipsis')) bad('clip', label(el) + ' text overflows (' + el.scrollWidth + '>' + el.clientWidth + ', overflow=' + s.overflowX + ', ellipsis=' + s.textOverflow + ')');
      }
      if (EMOJI.test(el.textContent)) bad('emoji', label(el) + ' contains an emoji');
    });

    /* 5. overlapping interactive elements in the top layer */
    for (var i = 0; i < inter_el.length; i++) for (var j = i + 1; j < inter_el.length; j++) {
      var a = inter_el[i], b = inter_el[j];
      if (a.contains(b) || b.contains(a)) continue;
      var ca = clipRect(a), cb = clipRect(b);
      if (ca.w < 2 || ca.h < 2 || cb.w < 2 || cb.h < 2) continue;
      if (inter(ca, cb) > 16) bad('overlap', label(a) + ' overlaps ' + label(b));
    }

    /* 6. HUD top band (pill + pause + optional FPS) must stay under 18% of viewport height */
    var band = null, hud = document.getElementById('hud');
    if (hud && !hud.hidden) {
      var tops = [], bots = [];
      ['hudPill', 'pauseBtn', 'fps'].forEach(function (id) { var e = document.getElementById(id); if (e && vis(e)) { var r = e.getBoundingClientRect(); tops.push(r.top); bots.push(r.bottom); } });
      if (tops.length) {
        var bh = Math.max.apply(null, bots) - Math.min.apply(null, tops);
        band = { px: Math.round(bh), pct: +(bh / vh * 100).toFixed(1) };
        if (band.pct > 18) bad('hud', 'top HUD band is ' + band.pct + '% of height (' + band.px + 'px of ' + vh + ')');
      }
    }
    return { ok: issues.length === 0, state: stateName || '', size: vw + 'x' + vh, scope: scope.id || scope.tagName.toLowerCase(), safe: safe, interactive: inter_el.length, minTap: minTap === 999 ? null : minTap, minFont: minFont === 999 ? null : minFont, hudBand: band, issues: issues };
  };
})();
