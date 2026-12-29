/* Royal Armory — Canvas FX: ambient particles + cinematic slash sequence */
(function () {
  'use strict';

  function clamp01(x) { return x < 0 ? 0 : (x > 1 ? 1 : x); }
  function easeOutCubic(t) { t = clamp01(t); return 1 - Math.pow(1 - t, 3); }
  function easeOutQuint(t) { t = clamp01(t); return 1 - Math.pow(1 - t, 5); }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.max(0, Math.min(1, a)) + ')'; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function mix(c1, c2, t) { return [Math.round(lerp(c1[0], c2[0], t)), Math.round(lerp(c1[1], c2[1], t)), Math.round(lerp(c1[2], c2[2], t))]; }

  function setupCanvas(canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
    var h = canvas.clientHeight || canvas.parentElement.clientHeight || 600;
    var tw = Math.max(1, Math.round(w * dpr)), th = Math.max(1, Math.round(h * dpr));
    if (canvas.width !== tw || canvas.height !== th) { canvas.width = tw; canvas.height = th; }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  /* ════════════════════ AmbientFX ════════════════════ */
  function AmbientFX(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.w = 0; this.h = 0;
    this.parts = [];
    this.palette = { rgb: [243, 217, 138], mode: 'dust' };
    this.running = false;
    this._tick = this._tick.bind(this);
  }

  AmbientFX.prototype.setPalette = function (pal) {
    var modeChanged = pal && pal.mode && pal.mode !== this.palette.mode;
    this.palette = Object.assign({}, this.palette, pal || {});
    // re-tint existing particles smoothly; drop persistent ones when the mode changes
    var c = this.palette.rgb;
    var self = this;
    this.parts = this.parts.filter(function (p) {
      if (p.keep) return true;
      if (modeChanged && p.maxLife > 9000) return false;
      p.rgb = c; return true;
    });
  };

  AmbientFX.prototype.burst = function (count, opts) {
    opts = opts || {};
    var pal = this.palette;
    var rgb = opts.rgb || pal.rgb;
    var cx = opts.x != null ? opts.x : this.w * 0.5;
    var cy = opts.y != null ? opts.y : this.h * 0.5;
    for (var i = 0; i < (count || 24); i++) {
      var a = rnd(0, Math.PI * 2), sp = rnd(1.2, 5.2);
      this.parts.push({
        type: opts.type || (pal.mode === 'petals' ? 'petal' : 'spark'),
        x: cx + rnd(-10, 10), y: cy + rnd(-10, 10),
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.6,
        r: rnd(1.6, 4.2), rot: rnd(0, 6.28), vr: rnd(-0.12, 0.12),
        life: 0, maxLife: rnd(500, 1300), rgb: rgb, g: 0.02, alpha: 1, keep: false
      });
    }
    this._kick();
  };

  AmbientFX.prototype._spawn = function (initial) {
    var pal = this.palette, w = this.w, h = this.h;
    if (w < 2 || h < 2) return;
    if (pal.mode === 'petals') {
      this.parts.push({
        type: 'petal',
        x: rnd(-20, w), y: initial ? rnd(0, h) : rnd(-40, -10),
        vx: rnd(-0.35, 0.45), vy: rnd(0.35, 0.95),
        r: rnd(4, 9), rot: rnd(0, 6.28), vr: rnd(-0.03, 0.03),
        life: 0, maxLife: 99999, rgb: [255, 190, 208], g: 0, sway: rnd(0.4, 1.3), ph: rnd(0, 6.28), alpha: 0.9
      });
    } else if (pal.mode === 'spark') {
      this.parts.push({
        type: 'spark',
        x: rnd(0, w), y: rnd(0, h),
        vx: rnd(-0.15, 0.15), vy: rnd(-0.5, -0.12),
        r: rnd(1, 2.4), rot: rnd(0, 6.28), vr: 0,
        life: 0, maxLife: rnd(1400, 3200), rgb: pal.rgb.slice(), g: 0, alpha: 0.8
      });
    } else {
      this.parts.push({
        type: 'dust',
        x: rnd(0, w), y: initial ? rnd(0, h) : rnd(h * 0.55, h + 10),
        vx: rnd(-0.12, 0.12), vy: rnd(-0.55, -0.18),
        r: rnd(0.8, 2.4), rot: 0, vr: 0,
        life: 0, maxLife: rnd(2200, 4600), rgb: pal.rgb.slice(), g: 0, alpha: 0.75,
        sway: rnd(0.3, 1.0), ph: rnd(0, 6.28)
      });
    }
  };

  AmbientFX.prototype._kick = function () {
    if (!this.running) { this.running = true; this._last = performance.now(); requestAnimationFrame(this._tick); }
  };

  AmbientFX.prototype.start = function () {
    var self = this;
    this._kick();
    if (!this._ro) {
      this._ro = new ResizeObserver(function () { self._resize(); });
      try { this._ro.observe(this.canvas); } catch (e) {}
    }
  };

  AmbientFX.prototype._resize = function () {
    var s = setupCanvas(this.canvas);
    this.w = s.w; this.h = s.h;
  };

  AmbientFX.prototype._tick = function (now) {
    var dt = Math.min(48, now - (this._last || now));
    this._last = now;
    var s = setupCanvas(this.canvas);
    this.w = s.w; this.h = s.h;
    var ctx = s.ctx;
    var targetCount = this.palette.mode === 'petals' ? 22 : (this.palette.mode === 'spark' ? 30 : 34);
    var active = 0;
    for (var i = 0; i < this.parts.length; i++) if (this.parts[i].maxLife > 9000) active++;
    if (active < targetCount && Math.random() < 0.35) { this._spawn(false); }
    if (this.parts.length < targetCount * 0.6) { for (var k = 0; k < targetCount; k++) this._spawn(true); }

    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = 'lighter';
    var out = [];
    for (var j = 0; j < this.parts.length; j++) {
      var p = this.parts[j];
      p.life += dt;
      var f = dt / 16.67;
      p.ph = (p.ph || 0) + 0.02 * f;
      p.x += (p.vx + (p.sway ? Math.sin(p.ph) * p.sway * 0.25 : 0)) * f;
      p.y += p.vy * f;
      p.vy += p.g * f;
      p.rot += p.vr * f;
      if (p.life > p.maxLife) continue;
      if (p.y < -30 || p.y > this.h + 30 || p.x < -40 || p.x > this.w + 40) {
        if (p.maxLife > 9000) { p.life = 0; p.x = rnd(-20, this.w); p.y = p.type === 'petal' ? -20 : this.h + 10; out.push(p); }
        continue;
      }
      if (p.type === 'petal') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot + Math.sin(p.ph) * 0.6);
        var grd = ctx.createLinearGradient(-p.r, 0, p.r, 0);
        grd.addColorStop(0, 'rgba(255,225,235,0.95)');
        grd.addColorStop(1, 'rgba(255,150,180,0.85)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        var lifeK = p.maxLife > 9000 ? 1 : (1 - p.life / p.maxLife);
        var twinkle = 0.55 + 0.45 * Math.sin(p.ph * 2.1 + p.r * 3);
        var a = (p.alpha || 0.8) * lifeK * twinkle;
        ctx.fillStyle = rgba(p.rgb, a);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.type === 'spark') {
          ctx.strokeStyle = rgba(p.rgb, a * 0.6);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x - p.r * 2.4, p.y); ctx.lineTo(p.x + p.r * 2.4, p.y);
          ctx.moveTo(p.x, p.y - p.r * 2.4); ctx.lineTo(p.x, p.y + p.r * 2.4);
          ctx.stroke();
        }
      }
      out.push(p);
    }
    this.parts = out;

    if (!this.running) return;
    requestAnimationFrame(this._tick);
  };

  /* ════════════════════ SlashFX ════════════════════ */
  function SlashFX(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.playing = false;
    this.sparks = [];
    this.rings = [];
    this.streaks = [];
    this.t0 = 0;
    this.spec = null;
    this._tick = this._tick.bind(this);
  }

  SlashFX.prototype.play = function (spec) {
    // spec: { rgb, dragon, power, level, tierKey, royal, jade, crimson, pierce }
    this.spec = spec;
    this.sparks = [];
    this.rings = [];
    this.streaks = [];
    this.playing = true;
    this.t0 = performance.now();
    requestAnimationFrame(this._tick);
    return 2700;
  };

  SlashFX.prototype._spawnArcSparks = function (cx, cy, R, angLead, angTrail, rgb, n, speedK) {
    var acc = mix(rgb, [255, 255, 255], 0.35);
    for (var i = 0; i < n; i++) {
      var a = rnd(angLead - angTrail, angLead);
      var rr = R + rnd(-18, 18);
      var x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      var tangent = a + Math.PI / 2;
      var sp = rnd(1.5, 7.5) * (speedK || 1);
      this.sparks.push({
        x: x, y: y,
        vx: Math.cos(tangent) * sp + Math.cos(a) * rnd(-1, 2.4),
        vy: Math.sin(tangent) * sp + Math.sin(a) * rnd(-1, 2.4),
        r: rnd(1.1, 3.6), life: 0, maxLife: rnd(260, 820),
        rgb: Math.random() < 0.3 ? acc : rgb, drag: 0.94
      });
    }
  };

  SlashFX.prototype._spawnBurst = function (x, y, rgb, n, sMin, sMax, lifeMin, lifeMax) {
    for (var i = 0; i < n; i++) {
      var a = rnd(0, Math.PI * 2), sp = rnd(sMin, sMax);
      this.sparks.push({
        x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        r: rnd(1.2, 4.2), life: 0, maxLife: rnd(lifeMin, lifeMax),
        rgb: Math.random() < 0.22 ? [255, 255, 255] : rgb, drag: 0.95
      });
    }
  };

  SlashFX.prototype._crescent = function (ctx, cx, cy, R, aLead, aTrail, maxW, rgb, alpha, inner) {
    // tapered crescent band between aLead-maxTrail and aLead
    var n = 34;
    var pts = [];
    for (var i = 0; i <= n; i++) {
      var k = i / n;
      var th = aLead - aTrail * (1 - k);
      var w = maxW * Math.pow(Math.sin(Math.PI * k), 0.75);
      pts.push({ x: cx + Math.cos(th) * R, y: cy + Math.sin(th) * R, nx: Math.cos(th), ny: Math.sin(th), w: w });
    }
    ctx.beginPath();
    for (var i2 = 0; i2 <= n; i2++) {
      var p = pts[i2];
      var ox = p.x + p.nx * p.w * 0.5, oy = p.y + p.ny * p.w * 0.5;
      if (i2 === 0) ctx.moveTo(ox, oy); else ctx.lineTo(ox, oy);
    }
    for (var i3 = n; i3 >= 0; i3--) {
      var q = pts[i3];
      ctx.lineTo(q.x - q.nx * q.w * 0.5, q.y - q.ny * q.w * 0.5);
    }
    ctx.closePath();
    if (inner) {
      ctx.fillStyle = rgba(mix(rgb, [255, 255, 255], 0.7), alpha);
    } else {
      ctx.fillStyle = rgba(rgb, alpha * 0.75);
    }
    ctx.fill();
    // bright leading edge
    ctx.beginPath();
    ctx.arc(cx, cy, R, aLead - 0.16, aLead + 0.04);
    ctx.strokeStyle = rgba(mix(rgb, [255, 255, 255], 0.8), alpha);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  SlashFX.prototype._dragon = function (ctx, cx, cy, R, headAngle, span, rgb, alpha) {
    // luminous serpentine dragon coiling along the slash arc
    var segs = 46;
    var phase = headAngle * 1.8;
    for (var i = segs; i >= 0; i--) {
      var k = i / segs; // 0 tail .. 1 head
      var th = headAngle - span * (1 - k);
      var wob = Math.sin(k * 9 + phase) * R * 0.075 * (1 - k * 0.35);
      var rr = R * (1.01 + 0.05 * Math.sin(k * 6 + phase * 0.7)) + wob;
      var x = cx + Math.cos(th) * rr, y = cy + Math.sin(th) * rr;
      var rad = 1.2 + 10.5 * Math.pow(k, 1.4);
      // dorsal spikes
      if (i % 4 === 2 && k < 0.92) {
        var px = -Math.sin(th), py = Math.cos(th);
        ctx.beginPath();
        ctx.moveTo(x - px * rad * 1.1, y - py * rad * 1.1);
        ctx.lineTo(x + Math.cos(th) * rad * 2.0, y + Math.sin(th) * rad * 2.0);
        ctx.lineTo(x + px * rad * 1.1, y + py * rad * 1.1);
        ctx.closePath();
        ctx.fillStyle = rgba(rgb, alpha * 0.55 * k);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fillStyle = rgba(mix(rgb, [255, 255, 255], 0.25 + 0.35 * k), alpha * (0.28 + 0.6 * k));
      ctx.fill();
      // inner bright core
      ctx.beginPath();
      ctx.arc(x, y, rad * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = rgba([255, 255, 255], alpha * 0.35 * k);
      ctx.fill();
      if (i === 0) {
        // head at index 0? loop draws tail first at i=segs => th = headAngle - span*(1-1)= headAngle... so k=1 is head index 0
      }
      if (i === 0) {
        // draw the head at (x,y) oriented along tangent
        var tangent = th + Math.PI / 2;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(tangent);
        // skull
        ctx.beginPath();
        ctx.ellipse(9, 0, 17, 11, 0, 0, Math.PI * 2);
        ctx.fillStyle = rgba(mix(rgb, [255, 255, 255], 0.45), alpha);
        ctx.fill();
        // snout
        ctx.beginPath();
        ctx.moveTo(20, -7); ctx.lineTo(40, -2); ctx.lineTo(38, 5); ctx.lineTo(20, 8);
        ctx.closePath();
        ctx.fillStyle = rgba(mix(rgb, [255, 255, 255], 0.5), alpha);
        ctx.fill();
        // horns
        ctx.strokeStyle = rgba([255, 255, 255], alpha * 0.8);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(2, -9); ctx.quadraticCurveTo(-16, -22, -30, -16);
        ctx.moveTo(2, 9); ctx.quadraticCurveTo(-14, 22, -28, 18);
        ctx.stroke();
        // whiskers
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(36, 2); ctx.quadraticCurveTo(52, -8, 64, -2);
        ctx.moveTo(36, 4); ctx.quadraticCurveTo(52, 14, 64, 10);
        ctx.stroke();
        // eye
        ctx.beginPath();
        ctx.arc(20, -4, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = rgba([255, 255, 255], alpha);
        ctx.fill();
        ctx.restore();
      }
    }
  };

  SlashFX.prototype._tick = function (now) {
    if (!this.playing) return;
    var spec = this.spec;
    var s = setupCanvas(this.canvas);
    var ctx = s.ctx, w = s.w, h = s.h;
    var t = now - this.t0;
    var rgb = spec.rgb || [243, 217, 138];
    var cx = w * 0.5, cy = h * 0.45;
    var R = Math.min(w, h) * 0.40;
    var T_CHARGE = 380, T_SLASH_END = 660, T_IMPACT = 600, T_FADE0 = 1220, T_END = 2650;

    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';

    var a0 = (-78) * Math.PI / 180, a1 = (102) * Math.PI / 180;

    // ── CHARGE ─────────────────────────────────────────────
    if (t < T_CHARGE) {
      var c = t / T_CHARGE;
      // converging ring + glow
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (0.35 + 0.55 * c));
      g.addColorStop(0, rgba(rgb, 0.34 * c));
      g.addColorStop(0.6, rgba(rgb, 0.10 * c));
      g.addColorStop(1, rgba(rgb, 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R * (0.35 + 0.55 * c), 0, Math.PI * 2); ctx.fill();
      // inward streaks
      for (var i = 0; i < 26; i++) {
        var ang = (i / 26) * Math.PI * 2 + rnd(-0.1, 0.1);
        var r0 = R * (1.25 - 0.85 * easeOutCubic(c));
        var x0 = cx + Math.cos(ang) * r0, y0 = cy + Math.sin(ang) * r0;
        var x1 = cx + Math.cos(ang) * (r0 + 46), y1 = cy + Math.sin(ang) * (r0 + 46);
        ctx.strokeStyle = rgba(rgb, 0.45 * c);
        ctx.lineWidth = rnd(1, 2.4);
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
      // charge core
      ctx.beginPath(); ctx.arc(cx, cy, 4 + 26 * c, 0, Math.PI * 2);
      ctx.fillStyle = rgba([255, 255, 255], 0.5 * c); ctx.fill();
    }

    // ── SLASH sweep ────────────────────────────────────────
    if (t >= T_CHARGE && t < T_SLASH_END + 260) {
      var sp = clamp01((t - T_CHARGE) / (T_SLASH_END - T_CHARGE));
      var e = easeOutQuint(sp);
      var lead = lerp(a0, a1, e);
      var trailSpan = lerp(1.55, 1.15, sp);
      var fadeOutSlash = t > T_SLASH_END ? 1 - clamp01((t - T_SLASH_END) / 250) : 1;
      // outer echo
      this._crescent(ctx, cx, cy, R * 1.1, lead - 0.10, trailSpan * 0.9, 54, rgb, 0.30 * fadeOutSlash, false);
      // main blade aura
      this._crescent(ctx, cx, cy, R, lead, trailSpan, 72, rgb, 0.72 * fadeOutSlash, false);
      // white-hot core
      this._crescent(ctx, cx, cy, R, lead, trailSpan * 0.82, 26, mix(rgb, [255, 255, 255], 0.75), 0.95 * fadeOutSlash, true);
      // inner echo
      if (sp < 1) this._crescent(ctx, cx, cy, R * 0.9, lead, trailSpan * 0.6, 30, rgb, 0.35, false);

      if (sp < 1 && Math.random() < 0.9) {
        this._spawnArcSparks(cx, cy, R, lead, trailSpan, rgb, 9, 1.1);
      }
      // pierce needles (midnight)
      if (spec.pierce) {
        ctx.strokeStyle = rgba([154, 168, 255], 0.7 * fadeOutSlash);
        ctx.lineWidth = 1.6;
        for (var q = 0; q < 3; q++) {
          var aa = a0 + (a1 - a0) * (0.25 + q * 0.25);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(aa) * R * 0.55, cy + Math.sin(aa) * R * 0.55);
          ctx.lineTo(cx + Math.cos(aa) * R * 1.35, cy + Math.sin(aa) * R * 1.35);
          ctx.stroke();
        }
      }
    }

    // ── IMPACT ─────────────────────────────────────────────
    if (t >= T_IMPACT) {
      var it = t - T_IMPACT;
      // flash
      if (it < 260) {
        var fk = 1 - it / 260;
        var fg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.15);
        fg.addColorStop(0, rgba(mix(rgb, [255, 255, 255], 0.55), 0.75 * fk));
        fg.addColorStop(0.45, rgba(rgb, 0.35 * fk));
        fg.addColorStop(1, rgba(rgb, 0));
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2); ctx.fill();
      }
      // shock rings
      if (it < 720 && !this._ringsSpawned) {
        this._ringsSpawned = true;
        for (var rr = 0; rr < 4; rr++) this.rings.push({ delay: rr * 70, life: 0, dur: 620, rgb: rr % 2 ? mix(rgb, [255, 255, 255], 0.5) : rgb, lw: 9 - rr * 1.6 });
      }
      for (var k2 = this.rings.length - 1; k2 >= 0; k2--) {
        var r = this.rings[k2];
        if (it < r.delay) continue;
        r.life += 16.67;
        var rk = clamp01(r.life / r.dur);
        var rad = lerp(22, R * 1.28, easeOutCubic(rk));
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(r.rgb, (1 - rk) * 0.75);
        ctx.lineWidth = r.lw * (1 - rk) + 0.6;
        ctx.stroke();
      }
      // radial burst
      if (it < 90 && !this._burstSpawned) {
        this._burstSpawned = true;
        this._spawnBurst(cx, cy, rgb, 80 + spec.level * 4, 2.2, 11.5, 420, 1150);
        if (spec.jade) this._spawnBurst(cx, cy, [120, 245, 190], 26, 1.5, 7, 500, 1300);
        if (spec.crimson) this._spawnBurst(cx, cy, [255, 120, 90], 30, 1.5, 9, 450, 1200);
        if (spec.pierce) this._spawnBurst(cx, cy, [150, 164, 255], 26, 2, 9, 450, 1100);
      }
      // dragon (tier 3+, royal gold, or pierce variant)
      if (spec.dragon) {
        var dt = (t - 350) / 900; // 0..1 over ~900ms
        if (dt > 0 && dt < 1.15) {
          var dk = easeOutCubic(clamp01(dt));
          var headAng = lerp(a0 - 0.25, a1 + 0.55, dk);
          var dalpha = clamp01((1.15 - dt) / 0.5);
          this._dragon(ctx, cx, cy, R * 0.96, headAng, 1.25, rgb, dalpha * 0.95);
        }
      }
      // lingering glow
      if (t < T_FADE0 + 300) {
        var gk = 1 - clamp01((t - T_FADE0) / 600);
        if (gk > 0) {
          var lg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.75);
          lg.addColorStop(0, rgba(rgb, 0.16 * gk));
          lg.addColorStop(1, rgba(rgb, 0));
          ctx.fillStyle = lg;
          ctx.beginPath(); ctx.arc(cx, cy, R * 0.75, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // ── SPARKS ─────────────────────────────────────────────
    for (var si = this.sparks.length - 1; si >= 0; si--) {
      var p = this.sparks[si];
      p.life += 16.67;
      if (p.life >= p.maxLife) { this.sparks.splice(si, 1); continue; }
      var f = 1;
      p.x += p.vx * f; p.y += p.vy * f;
      p.vx *= p.drag; p.vy *= p.drag; p.vy += 0.05;
      var lk = 1 - p.life / p.maxLife;
      ctx.fillStyle = rgba(p.rgb, lk * 0.95);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.4 + 0.6 * lk), 0, Math.PI * 2); ctx.fill();
      // short trail
      ctx.strokeStyle = rgba(p.rgb, lk * 0.35);
      ctx.lineWidth = p.r * 0.7;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 2.4, p.y - p.vy * 2.4); ctx.stroke();
    }

    if (t >= T_END) {
      this.playing = false;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);
      return;
    }
    requestAnimationFrame(this._tick);
  };

  // reset per-play scratch flags
  var _origPlay = SlashFX.prototype.play;
  SlashFX.prototype.play = function (spec) {
    this._ringsSpawned = false;
    this._burstSpawned = false;
    return _origPlay.call(this, spec);
  };

  window.RA = window.RA || {};
  RA.AmbientFX = AmbientFX;
  RA.SlashFX = SlashFX;
})();
