/* BlockWorld GO Parkour — shared feel module: motion, sound and haptics.
 * All three are driven from here so every screen moves, sounds and vibrates the same way.
 * Sounds are generated with the WebAudio API. No audio files.
 */
(function (root) {
  'use strict';
  var T = root.PK_TOKENS;
  var reduced = false;

  /* ---------- Motion ---------- */
  function setReduced(v) { reduced = !!v; }
  function isReduced() { return reduced; }
  function dur() { return reduced ? 0 : (T ? T.motion.base : 180); }

  function show(el) {
    if (!el) return;
    clearTimeout(el.__pkT);
    el.hidden = false;
    el.classList.remove('is-leaving');
    void el.offsetWidth;
    el.classList.add('is-open');
  }
  function hide(el) {
    if (!el || el.hidden) return;
    el.classList.add('is-leaving');
    el.classList.remove('is-open');
    clearTimeout(el.__pkT);
    el.__pkT = setTimeout(function () {
      if (!el.classList.contains('is-open')) { el.hidden = true; el.classList.remove('is-leaving'); }
    }, dur() + 12);
  }
  function hideNow(el) {
    if (!el) return;
    clearTimeout(el.__pkT);
    el.hidden = true;
    el.classList.remove('is-open', 'is-leaving');
  }

  /* ---------- Audio ---------- */
  var ac = null, master = null, sfxBus = null, musBus = null;
  var vol = { music: 0.35, sfx: 0.7, mute: false };
  var musicOn = false, musNodes = null;
  var lastPlay = {};

  function ensure() {
    if (!ac) {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      master = ac.createGain(); master.connect(ac.destination);
      sfxBus = ac.createGain(); sfxBus.connect(master);
      musBus = ac.createGain(); musBus.connect(master);
      applyVolumes();
    }
    if (ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
    return ac;
  }
  function applyVolumes() {
    if (!ac) return;
    master.gain.value = vol.mute ? 0 : 1;
    sfxBus.gain.value = vol.sfx * 0.9;
    musBus.gain.value = vol.music * 0.42;
  }
  function setVolumes(v) {
    if (v.music != null) vol.music = Math.max(0, Math.min(1, v.music));
    if (v.sfx != null) vol.sfx = Math.max(0, Math.min(1, v.sfx));
    if (v.mute != null) vol.mute = !!v.mute;
    applyVolumes();
  }

  function env(g, t, a, d, peak) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function tone(type, f0, f1, t, d, peak) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + d);
    env(g, t, 0.008, d, peak);
    o.connect(g); g.connect(sfxBus);
    o.start(t); o.stop(t + d + 0.06);
  }
  function noise(t, d, peak, type, f0, f1, q) {
    var n = Math.max(1, Math.floor(ac.sampleRate * (d + 0.02)));
    var buf = ac.createBuffer(1, n, ac.sampleRate), ch = buf.getChannelData(0);
    for (var i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    var src = ac.createBufferSource(); src.buffer = buf;
    var flt = ac.createBiquadFilter(); flt.type = type; flt.Q.value = q || 0.8;
    flt.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) flt.frequency.exponentialRampToValueAtTime(f1, t + d);
    var g = ac.createGain(); env(g, t, 0.01, d, peak);
    src.connect(flt); flt.connect(g); g.connect(sfxBus);
    src.start(t); src.stop(t + d + 0.06);
  }
  function canPlay(name, gap) {
    var now = (root.performance ? performance.now() : Date.now());
    if (lastPlay[name] && now - lastPlay[name] < gap) return false;
    lastPlay[name] = now; return true;
  }

  var SFX = {
    jump: function (t) { tone('triangle', 300, 560, t, 0.11, 0.13); },
    land: function (t) { tone('sine', 130, 72, t, 0.09, 0.17); noise(t, 0.05, 0.05, 'lowpass', 520, 300, 0.7); },
    splash: function (t) { noise(t, 0.28, 0.17, 'bandpass', 1100, 320, 1.1); tone('sine', 240, 140, t, 0.12, 0.05); },
    checkpoint: function (t) { tone('sine', 659.25, 659.25, t, 0.14, 0.12); tone('sine', 880, 880, t + 0.09, 0.22, 0.10); },
    clear: function (t) {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { tone('triangle', f, f, t + i * 0.075, 0.34, 0.11); });
      tone('sine', 261.63, 261.63, t, 0.5, 0.06);
    },
    tap: function (t) { tone('sine', 700, 620, t, 0.045, 0.055); }
  };

  function sfx(name) {
    if (!ac && !ensure()) return;
    if (!SFX[name]) return;
    if (!canPlay(name, name === 'tap' ? 40 : 60)) return;
    try { SFX[name](ac.currentTime + 0.005); } catch (e) {}
  }

  /* Slow ambient pad. Original, generated in code. */
  function startMusic() {
    if (musicOn || !ensure()) return;
    musicOn = true;
    var pad = ac.createGain(); pad.gain.value = 0.2;
    var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 540;
    lp.connect(pad); pad.connect(musBus);
    var freqs = [110, 164.81, 220, 277.18];
    var oscs = freqs.map(function (f, i) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = i % 2 ? 'sine' : 'triangle';
      o.frequency.value = f;
      o.detune.value = i % 2 ? 6 : -5;
      g.gain.value = 0.2;
      o.connect(g); g.connect(lp); o.start();
      return o;
    });
    var lfo = ac.createOscillator(), lg = ac.createGain();
    lfo.frequency.value = 0.07; lg.gain.value = 0.06;
    lfo.connect(lg); lg.connect(pad.gain); lfo.start();
    musNodes = { oscs: oscs, lfo: lfo };
  }
  function stopMusic() {
    if (!musicOn || !musNodes) return;
    musicOn = false;
    try { musNodes.oscs.forEach(function (o) { o.stop(); }); musNodes.lfo.stop(); } catch (e) {}
    musNodes = null;
  }
  /* Call from the first user gesture. Browsers block audio before that. */
  function unlock() {
    if (!ensure()) return;
    if (vol.music > 0 && !vol.mute) startMusic();
  }

  /* ---------- Haptics ---------- */
  var HAP = { land: 8, checkpoint: 18, clear: [14, 36, 22], splash: 6 };
  function haptic(kind) {
    if (!root.navigator || !navigator.vibrate) return;
    var p = HAP[kind]; if (p == null) return;
    try { navigator.vibrate(p); } catch (e) {}
  }

  root.PKFeel = {
    setReduced: setReduced, isReduced: isReduced,
    show: show, hide: hide, hideNow: hideNow,
    sfx: sfx, unlock: unlock, setVolumes: setVolumes,
    startMusic: startMusic, stopMusic: stopMusic, haptic: haptic,
    get audioReady() { return !!ac; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
