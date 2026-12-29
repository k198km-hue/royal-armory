/* Royal Armory — tiny WebAudio synth for UI feedback (no audio files needed). */
(function () {
  var ctx = null;
  var master = null;
  var soundOn = true;
  try { soundOn = localStorage.getItem('ra.sound') !== 'off'; } catch (e) {}

  function ensure() {
    if (!soundOn) return null;
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);
    return ctx;
  }

  function tone(freq, t0, dur, type, gain, freqTo) {
    var c = ensure(); if (!c) return;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, c.currentTime + t0);
    if (freqTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqTo), c.currentTime + t0 + dur);
    g.gain.setValueAtTime(0.0001, c.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.3, c.currentTime + t0 + Math.min(0.02, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t0 + dur);
    o.connect(g); g.connect(master);
    o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + 0.03);
  }

  function noise(t0, dur, gain, from, to, q) {
    var c = ensure(); if (!c) return;
    var len = Math.max(1, Math.floor(c.sampleRate * dur));
    var buf = c.createBuffer(1, len, c.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var src = c.createBufferSource(); src.buffer = buf;
    var flt = c.createBiquadFilter(); flt.type = 'bandpass'; flt.Q.value = q || 1.2;
    flt.frequency.setValueAtTime(from || 800, c.currentTime + t0);
    flt.frequency.exponentialRampToValueAtTime(Math.max(40, to || 400), c.currentTime + t0 + dur);
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, c.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.4, c.currentTime + t0 + Math.min(0.05, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t0 + dur);
    src.connect(flt); flt.connect(g); g.connect(master);
    src.start(c.currentTime + t0); src.stop(c.currentTime + t0 + dur + 0.05);
  }

  var S = {
    isOn: function () { return soundOn; },
    toggle: function () {
      soundOn = !soundOn;
      try { localStorage.setItem('ra.sound', soundOn ? 'on' : 'off'); } catch (e) {}
      if (soundOn) S.select();
      return soundOn;
    },
    select: function () {
      tone(740, 0, 0.12, 'triangle', 0.22);
      tone(1108, 0.06, 0.18, 'triangle', 0.18);
    },
    upgrade: function (level) {
      var seq = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < 4; i++) tone(seq[i] * (1 + level * 0.012), i * 0.055, 0.22, 'triangle', 0.2);
      noise(0, 0.18, 0.12, 3000, 9000, 2.2);
    },
    equip: function () {
      tone(1568, 0, 0.16, 'sine', 0.22);
      tone(2093, 0.03, 0.22, 'sine', 0.16);
      tone(1174.7, 0.10, 0.25, 'triangle', 0.14);
    },
    smile: function () {
      var seq = [880, 1108.7, 1318.5, 1760];
      for (var i = 0; i < 4; i++) tone(seq[i], i * 0.07, 0.5, 'sine', 0.16);
    },
    slash: function (level, isDragon) {
      var c = ensure(); if (!c) return;
      var t = c.currentTime;
      // charge: rising hum
      var o = c.createOscillator(); o.type = 'sawtooth';
      var f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 4;
      var g = c.createGain();
      o.frequency.setValueAtTime(90, t);
      o.frequency.exponentialRampToValueAtTime(520 + level * 45, t + 0.36);
      f.frequency.setValueAtTime(300, t);
      f.frequency.exponentialRampToValueAtTime(2600, t + 0.36);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.3);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      o.connect(f); f.connect(g); g.connect(master);
      o.start(t); o.stop(t + 0.42);
      // whoosh
      noise(0.36, 0.34, 0.55, 500, 5200, 1.1);
      // impact boom
      tone(150, 0.44, 0.55, 'sine', 0.55, 42);
      noise(0.44, 0.42, 0.35, 900, 110, 0.8);
      // shimmer / dragon call for high tiers
      if (isDragon) {
        tone(220, 0.44, 0.7, 'sawtooth', 0.12, 330);
        tone(440, 0.48, 0.8, 'triangle', 0.1, 660);
        noise(0.46, 0.55, 0.18, 2200, 700, 3.5);
      }
      tone(1318.5, 0.5, 0.4, 'sine', 0.14);
      tone(1760, 0.56, 0.5, 'sine', 0.1);
    }
  };

  window.RA = window.RA || {};
  RA.sfx = S;
})();
