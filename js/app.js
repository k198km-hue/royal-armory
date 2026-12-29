/* Royal Armory — interactive showcase controller */
(function () {
  'use strict';
  var RA = window.RA;
  var $ = function (id) { return document.getElementById(id); };
  var qsa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var pad = function (n) { return String(n); };

  /* ── persisted state ──────────────────────────────────── */
  var state = {
    tab: 'swords',
    swordId: 'sain_geom',
    levels: { sain_geom: 0, hwando: 0, byeol_ungeom: 0, gundo: 0 },
    norigae: 'none',
    charId: 'seoyeon',
    expr: 'smile',
    zoom: false
  };
  function lv() { return state.levels[state.swordId] || 0; }
  var STORE_KEY = 'ra.showcase.v1';
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (RA.SWORDS.some(function (x) { return x.id === s.swordId; })) state.swordId = s.swordId;
      if (s.levels && typeof s.levels === 'object') {
        RA.SWORDS.forEach(function (x) {
          if (typeof s.levels[x.id] === 'number') state.levels[x.id] = Math.max(0, Math.min(RA.MAX_LEVEL, Math.round(s.levels[x.id])));
        });
      } else if (typeof s.level === 'number') {
        state.levels[state.swordId] = Math.max(0, Math.min(RA.MAX_LEVEL, Math.round(s.level)));
      }
      if (RA.NORIGAES.some(function (x) { return x.id === s.norigae; })) state.norigae = s.norigae;
      if (RA.CHARACTERS.some(function (x) { return x.id === s.charId; })) state.charId = s.charId;
      if (['neutral', 'smile', 'determined'].indexOf(s.expr) >= 0) state.expr = s.expr;
      state.zoom = !!s.zoom;
      if (s.tab === 'hanbok' || s.tab === 'swords') state.tab = s.tab;
    } catch (e) {}
  }

  function sword() { return RA.SWORDS.filter(function (x) { return x.id === state.swordId; })[0] || RA.SWORDS[0]; }
  function norigae() { return RA.NORIGAES.filter(function (x) { return x.id === state.norigae; })[0] || RA.NORIGAES[0]; }
  function character() { return RA.CHARACTERS.filter(function (x) { return x.id === state.charId; })[0] || RA.CHARACTERS[0]; }
  function gradeOf(g) { return RA.GRADES[g] || RA.GRADES.Common; }
  function rgbaStr(rgb, a) { return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a + ')'; }

  /* ── Turntable (3D rotate: click-spin, drag, idle sway) ── */
  function Turntable(opts) {
    this.el = opts.el;          // element that receives rotateY/rotateX
    this.surface = opts.surface; // pointer surface (stage frame)
    this.base = 0;
    this.drag = 0;
    this.ry = 0; this.rx = 0;
    this.spinState = null;
    this.ampY = opts.ampY == null ? 11 : opts.ampY;
    this.ampX = opts.ampX == null ? 2.4 : opts.ampX;
    this.speed = opts.speed || 0.00055;
    this.pointerDown = false;
    this.lastX = 0; this.lastY = 0; this.startDrag = 0; this.startDragX = 0;
    this.tiltX = 0; this.startTiltX = 0;
    this.dragging = false;
    this._bind();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }
  Turntable.prototype._bind = function () {
    var self = this, s = this.surface;
    if (!s) return;
    s.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('button, a, .power-popup')) return;
      self.pointerDown = true; self.dragging = false;
      self.lastX = e.clientX; self.lastY = e.clientY;
      self.startDrag = self.drag; self.startDragX = self.tiltX;
      self._pid = e.pointerId;
      try { s.setPointerCapture(e.pointerId); } catch (err) {}
    });
    s.addEventListener('pointermove', function (e) {
      if (!self.pointerDown) return;
      var dx = e.clientX - self.lastX, dy = e.clientY - self.lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) self.dragging = true;
      if (self.dragging) {
        self.drag = self.startDrag + dx * 0.55;
        self.tiltX = Math.max(-14, Math.min(14, self.startDragX + dy * 0.16));
        s.classList.add('is-grabbing');
        if (self.onDrag) self.onDrag();
      }
    });
    var end = function (e) {
      if (!self.pointerDown) return;
      self.pointerDown = false; self.dragging = false;
      s.classList.remove('is-grabbing');
    };
    s.addEventListener('pointerup', end);
    s.addEventListener('pointercancel', end);
    s.addEventListener('pointerleave', function (e) { if (self.pointerDown && e.buttons === 0) end(e); });
  };
  Turntable.prototype.spin = function (turns, dur) {
    turns = turns == null ? 2 : turns;
    dur = dur || 1500;
    var from = this.ry;
    var to = this.base + 360 * turns;
    if (to < from + 360) to += 360;
    this.spinState = { from: from, to: to, t0: performance.now(), dur: dur };
  };
  Turntable.prototype._loop = function (now) {
    var ry;
    if (this.spinState) {
      var st = this.spinState;
      var p = Math.min(1, (now - st.t0) / st.dur);
      var e = 1 - Math.pow(1 - p, 3);
      ry = st.from + (st.to - st.from) * e;
      if (p >= 1) { this.base = st.to; this.spinState = null; }
    } else {
      var idle = this.dragging || this.pointerDown ? 0 : Math.sin(now * this.speed) * this.ampY;
      ry = this.base + idle + this.drag;
    }
    this.ry = ry;
    var rx;
    if (this.dragging || this.pointerDown) rx = this.tiltX;
    else rx = Math.sin(now * this.speed * 0.73 + 1.2) * this.ampX;
    this.rx = rx;
    this.el.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) rotateX(' + rx.toFixed(2) + 'deg)';
    requestAnimationFrame(this._loop);
  };

  /* ── DOM build: sword roster ──────────────────────────── */
  function buildSwordRoster() {
    var host = $('swordRoster');
    host.innerHTML = '';
    RA.SWORDS.forEach(function (s, i) {
      var g = gradeOf(s.grade);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'roster-card sword-card';
      b.dataset.sword = s.id;
      b.style.setProperty('--grade', g.color);
      b.innerHTML =
        '<span class="rc-index">0' + (i + 1) + '</span>' +
        '<span class="rc-thumb"><img src="' + s.imgWebp + '" alt="' + s.nameKr + '" loading="lazy"></span>' +
        '<span class="rc-body">' +
          '<span class="rc-grade">' + g.en + ' · ' + s.title.split(' · ')[0] + '</span>' +
          '<strong class="rc-name">' + s.nameKr + '</strong>' +
          '<span class="rc-en">' + s.nameHanja + ' · ' + s.nameEn + '</span>' +
          '<span class="rc-meta">공격력 ' + s.base.atk + ' · 검기 ' + s.base.aura + '</span>' +
        '</span>' +
        '<span class="rc-go" aria-hidden="true">→</span>';
      b.addEventListener('click', function () { selectSword(s.id); });
      host.appendChild(b);
    });
  }

  /* ── DOM build: norigae tiles ─────────────────────────── */
  function buildNorigaeGrid() {
    var host = $('norigaeGrid');
    host.innerHTML = '';
    RA.NORIGAES.forEach(function (n) {
      var g = n.grade ? gradeOf(n.grade) : null;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'nor-tile';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.dataset.norigae = n.id;
      if (g) b.style.setProperty('--grade', g.color);
      var icon = n.icon
        ? '<img src="' + n.icon + '" alt="' + n.nameKr + '" loading="lazy">'
        : '<i class="none-glyph" aria-hidden="true"></i>';
      var shortName = n.id === 'royal' ? '황금 왕실 매듭' : n.id === 'midnight' ? '미드나이트 용문' : n.nameKr;
      b.title = n.nameKr + (n.short && n.id !== 'none' ? ' — ' + n.short : '');
      b.innerHTML =
        '<span class="nor-ico">' + icon + '</span>' +
        '<span class="nor-name">' + shortName + '</span>' +
        '<span class="nor-check" aria-hidden="true">✓</span>';
      b.addEventListener('click', function () { selectNorigae(n.id); });
      host.appendChild(b);
    });
  }

  /* ── DOM build: stats rows ────────────────────────────── */
  var statRefs = {};
  function buildStatRows() {
    var host = $('dStats');
    host.innerHTML = '';
    statRefs = {};
    RA.STATS.forEach(function (st) {
      var li = document.createElement('li');
      li.className = 'stat-row';
      li.dataset.stat = st.key;
      li.innerHTML =
        '<span class="sr-label">' + st.label + '<small>' + st.en + '</small></span>' +
        '<span class="sr-parts">' +
          '<i class="sr-base" title="기본">0</i>' +
          '<i class="sr-up" title="강화">+0</i>' +
          '<i class="sr-nor" title="노리개">+0</i>' +
        '</span>' +
        '<span class="sr-total">0</span>';
      host.appendChild(li);
      statRefs[st.key] = {
        li: li,
        base: li.querySelector('.sr-base'),
        up: li.querySelector('.sr-up'),
        nor: li.querySelector('.sr-nor'),
        total: li.querySelector('.sr-total'),
        prev: null
      };
    });
  }

  function buildPips() {
    var host = $('dPips');
    host.innerHTML = '';
    for (var i = 0; i < RA.MAX_LEVEL; i++) {
      var s = document.createElement('span');
      s.className = 'pip';
      host.appendChild(s);
    }
  }

  /* ── FX instances ─────────────────────────────────────── */
  var swordAmbient, charAmbient, charFront, slashFx;
  var swordTT, charTT;

  /* ── Sword detail refresh ─────────────────────────────── */
  function fmtStat(key, val, unit) {
    return RA.fmt(val) + (unit || '');
  }

  function refreshSword(opts) {
    opts = opts || {};
    var s = sword(), g = gradeOf(s.grade), nor = norigae();
    var tier = RA.tierFor(lv(), state.norigae);
    var stats = RA.totalStats(s, lv(), state.norigae);
    var power = RA.slashPower(s, lv(), state.norigae);
    var pBase = RA.slashPower(s, 0, 'none');
    var pLv = RA.slashPower(s, lv(), 'none');

    // stage vars
    var frame = $('swordFrame');
    frame.style.setProperty('--aura', tier.rgb.join(','));
    frame.style.setProperty('--grade', g.color);

    // badges
    $('stageGrade').textContent = g.en + ' · ' + g.kr;
    $('stageGrade').style.setProperty('--grade', g.color);
    $('stageLevel').textContent = '+' + lv();
    $('stageLevel').classList.toggle('is-max', lv() >= RA.MAX_LEVEL);
    $('stageTier').innerHTML = '검기 · ' + tier.name + (tier.royal ? ' <em>✦</em>' : '');
    $('stageTier').style.setProperty('--aura', tier.rgb.join(','));

    // detail head
    $('dGrade').textContent = g.en + ' · ' + g.kr;
    $('dGrade').style.setProperty('--grade', g.color);
    $('dTitle').textContent = s.title;
    $('dName').textContent = s.nameKr;
    $('dHanja').textContent = s.nameHanja;
    $('dNameEn').textContent = s.nameEn;
    $('dLore').textContent = s.lore;
    $('swordImg').alt = s.nameKr + ' — ' + s.nameEn;

    // level & pips
    $('dLevel').textContent = '+' + lv();
    qsa('.pip', $('dPips')).forEach(function (p, i) {
      p.classList.toggle('on', i < lv());
      p.classList.toggle('max', lv() >= RA.MAX_LEVEL && i < lv());
    });
    $('upBtn').disabled = lv() >= RA.MAX_LEVEL;
    $('upMaxBtn').disabled = lv() >= RA.MAX_LEVEL;
    $('upResetBtn').disabled = lv() <= 0;

    // stats
    RA.STATS.forEach(function (st) {
      var r = statRefs[st.key], v = stats[st.key];
      r.base.textContent = fmtStat(st.key, v.base, st.unit);
      r.up.textContent = RA.signed(v.up) + (v.up ? st.unit : '');
      r.nor.textContent = RA.signed(v.nor) + (v.nor ? st.unit : '');
      r.total.textContent = fmtStat(st.key, v.total, st.unit);
      r.up.classList.toggle('zero', !v.up);
      r.nor.classList.toggle('zero', !v.nor);
      r.li.classList.toggle('has-up', v.up > 0);
      r.li.classList.toggle('has-nor', v.nor > 0);
      if (opts.bump && r.prev !== null && r.prev !== v.total) {
        r.li.classList.remove('bump'); void r.li.offsetWidth; r.li.classList.add('bump');
      }
      r.prev = v.total;
    });

    // power summary
    $('dPower').textContent = RA.fmt(power);
    $('dPower').classList.toggle('bump', false);
    $('dPowerSub').innerHTML =
      '기본 <b>' + RA.fmt(pBase) + '</b> · 강화 +' + lv() + ' 기여 <b>+' + RA.fmt(pLv - pBase) + '</b> · 노리개 기여 <b>+' + RA.fmt(power - pLv) + '</b>';

    // norigae tiles
    qsa('.nor-tile', $('norigaeGrid')).forEach(function (t) {
      var on = t.dataset.norigae === state.norigae;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    $('dNorName').textContent = nor.id === 'none' ? '장착 안 함' : nor.nameKr;
    $('dNorName').style.setProperty('--grade', nor.grade ? gradeOf(nor.grade).color : '#8f97ad');
    $('norDetail').innerHTML = nor.id === 'none'
      ? '<span class="nor-desc">' + nor.desc + '</span>'
      : '<span class="nor-desc">' + nor.desc + '</span><span class="nor-bonus-line">✦ ' + nor.short + '</span>';

    // equipped ornament on stage
    var mount = $('norigaeMount'), img = $('equippedNorigae');
    if (nor.id === 'none') {
      mount.classList.add('is-hidden');
      mount.classList.remove('is-on');
    } else {
      mount.classList.remove('is-hidden');
      if (img.getAttribute('src') !== nor.icon) img.src = nor.icon;
      img.alt = nor.nameKr;
    }
    mount.dataset.norigae = nor.id;
    mount.style.setProperty('--nor-glow', nor.id === 'royal' ? '243,217,138' : nor.id === 'jade' ? '120,235,190' : nor.id === 'midnight' ? '150,164,255' : '255,150,120');
  }

  /* ── Sword select / upgrade / norigae ─────────────────── */
  function applySwordImage() {
    var s = sword();
    var img = $('swordImg');
    img.src = s.img;
    img.alt = s.nameKr + ' — ' + s.nameEn;
  }

  function selectSword(id, opts) {
    opts = opts || {};
    if (!RA.SWORDS.some(function (x) { return x.id === id; })) return;
    var changed = state.swordId !== id;
    state.swordId = id;
    applySwordImage();
    var g = gradeOf(sword().grade);
    $('stageGrade').style.setProperty('--grade', g.color);
    qsa('.sword-card', $('swordRoster')).forEach(function (c) {
      c.classList.toggle('is-active', c.dataset.sword === id);
      c.setAttribute('aria-pressed', c.dataset.sword === id ? 'true' : 'false');
    });
    refreshSword();
    if (!opts.silent) {
      swordTT.spin(2, 1500);
      if (changed) RA.sfx.select();
      var tier = RA.tierFor(lv(), state.norigae);
      swordAmbient.setPalette({ rgb: tier.rgb, mode: 'dust' });
      swordAmbient.burst(16, { rgb: tier.rgb });
      pulse($('swordFrame'), 'flash-soft');
    }
    save();
  }

  function selectNorigae(id) {
    if (!RA.NORIGAES.some(function (x) { return x.id === id; })) return;
    var changed = state.norigae !== id;
    state.norigae = id;
    refreshSword({ bump: true });
    if (changed) {
      RA.sfx.equip();
      var nor = norigae();
      var tier = RA.tierFor(lv(), state.norigae);
      swordAmbient.setPalette({ rgb: tier.rgb, mode: 'dust' });
      var c = nor.id === 'jade' ? [120, 235, 190] : nor.id === 'midnight' ? [160, 172, 255] : nor.id === 'crimson' ? [255, 140, 110] : [255, 222, 130];
      swordAmbient.burst(22, { rgb: c });
      if (nor.id !== 'none') {
        var m = $('norigaeMount');
        m.classList.remove('is-on', 'pop'); void m.offsetWidth;
        m.classList.add('is-on', 'pop');
        var sp = $('norSpark');
        sp.classList.remove('go'); void sp.offsetWidth; sp.classList.add('go');
        pulse($('swordFrame'), 'flash-soft');
      }
    }
    save();
  }

  function setUpgrade(next, opts) {
    opts = opts || {};
    next = Math.max(0, Math.min(RA.MAX_LEVEL, next));
    if (next === lv()) return;
    var prev = lv();
    state.levels[state.swordId] = next;
    refreshSword({ bump: true });
    if (next > prev) {
      RA.sfx.upgrade(next);
      var tier = RA.tierFor(lv(), state.norigae);
      swordAmbient.setPalette({ rgb: tier.rgb, mode: 'dust' });
      swordAmbient.burst(18 + (next - prev) * 2, { rgb: tier.rgb, y: $('swordFrame').clientHeight * 0.42 });
      pulse($('swordFrame'), 'levelup-pulse');
      var lvBadge = $('stageLevel');
      lvBadge.classList.remove('pop'); void lvBadge.offsetWidth; lvBadge.classList.add('pop');
    } else {
      RA.sfx.select();
    }
    save();
  }

  function pulse(el, cls) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, 1100);
  }

  /* ── Slash sequence ───────────────────────────────────── */
  var slashBusy = false;
  function slash() {
    if (slashBusy) return;
    slashBusy = true;
    var s = sword(), nor = norigae();
    var tier = RA.tierFor(lv(), state.norigae);
    var stats = RA.totalStats(s, lv(), state.norigae);
    var power = RA.slashPower(s, lv(), state.norigae);
    var pBase = RA.slashPower(s, 0, 'none');
    var pLv = RA.slashPower(s, lv(), 'none');

    var spec = {
      rgb: tier.rgb, dragon: !!tier.dragon, power: power, level: lv(),
      tierKey: tier.key, name: tier.name,
      royal: !!tier.royal, jade: !!tier.jade || nor.effect === 'jade',
      crimson: !!tier.crimson || nor.effect === 'crimson', pierce: !!tier.pierce || nor.effect === 'midnight'
    };

    var frame = $('swordFrame'), swing = $('swordSwing');
    frame.classList.add('is-slashing');
    swing.classList.remove('slashing'); void swing.offsetWidth; swing.classList.add('slashing');
    $('slashBtn').disabled = true; $('slashBtn').classList.add('is-busy');

    slashFx.play(spec);
    RA.sfx.slash(lv(), !!tier.dragon);

    // impact shake, then the power readout rises after the slash itself is seen
    setTimeout(function () {
      frame.classList.remove('shake'); void frame.offsetWidth; frame.classList.add('shake');
    }, 610);
    setTimeout(function () {
      showPowerPopup({ s: s, nor: nor, tier: tier, stats: stats, power: power, pBase: pBase, pLv: pLv, level: lv() });
    }, 800);

    setTimeout(function () {
      frame.classList.remove('shake', 'is-slashing');
      swing.classList.remove('slashing');
      $('powerPopup').classList.remove('show');
      $('slashBtn').disabled = false; $('slashBtn').classList.remove('is-busy');
      slashBusy = false;
    }, 2950);
  }

  var countRAF = null;
  function showPowerPopup(d) {
    var pp = $('powerPopup');
    var tier = d.tier;
    $('ppTier').innerHTML = '검기 · <b>' + tier.name + '</b> <span>' + tier.hanja + '</span>' + (d.nor.id !== 'none' ? '<em> · ' + d.nor.nameKr + '</em>' : '');
    $('ppTier').style.setProperty('--aura', tier.rgb.join(','));
    $('ppValue').style.setProperty('--aura', tier.rgb.join(','));
    $('ppDetail').textContent =
      '공격력 ' + RA.fmt(d.stats.atk.total) + ' · 검기 ' + RA.fmt(d.stats.aura.total) +
      ' · 치명타 ' + RA.fmt(d.stats.crit.total) + '% · 관통 ' + RA.fmt(d.stats.pen.total) + '%' +
      ' · 보스 ' + RA.fmt(d.stats.boss.total) + '% · 행운 ' + RA.fmt(d.stats.luck.total);
    $('ppBonus').innerHTML =
      '기본 ' + RA.fmt(d.pBase) +
      ' <i>→</i> 강화 +' + d.level + ' 기여 <b>+' + RA.fmt(d.pLv - d.pBase) + '</b>' +
      ' <i>→</i> 노리개 기여 <b>+' + RA.fmt(d.power - d.pLv) + '</b>';
    pp.dataset.power = String(d.power);
    pp.dataset.tier = tier.key;
    pp.dataset.level = String(d.level);
    pp.dataset.norigae = state.norigae;

    pp.classList.remove('show'); void pp.offsetWidth; pp.classList.add('show');

    if (countRAF) cancelAnimationFrame(countRAF);
    var t0 = performance.now(), dur = 620, el = $('ppValue');
    el.textContent = '0';
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = RA.fmt(Math.round(d.power * e));
      if (p < 1) countRAF = requestAnimationFrame(step);
      else el.textContent = RA.fmt(d.power);
    })(performance.now());
  }

  /* ── Character roster & detail ────────────────────────── */
  function buildCharRoster() {
    var host = $('charRoster');
    host.innerHTML = '';
    RA.CHARACTERS.forEach(function (c, i) {
      var g = gradeOf(c.grade);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'roster-card char-card';
      b.dataset.char = c.id;
      b.style.setProperty('--grade', g.color);
      b.innerHTML =
        '<span class="rc-index">0' + (i + 1) + '</span>' +
        '<span class="rc-thumb"><img src="assets/characters/' + c.id + '_thumb.webp" alt="' + c.nameKr + '" loading="lazy"></span>' +
        '<span class="rc-body">' +
          '<span class="rc-grade">' + g.en + ' · ' + c.role + '</span>' +
          '<strong class="rc-name">' + c.nameKr + '</strong>' +
          '<span class="rc-en">' + c.nameEn + '</span>' +
          '<span class="rc-meta">매력 ' + c.stats.charm + ' · ' + (c.gender === 'f' ? '매혹적인 미소' : '꽃미남 미소') + '</span>' +
        '</span>' +
        '<span class="rc-go" aria-hidden="true">→</span>';
      b.addEventListener('click', function () { selectChar(c.id); });
      host.appendChild(b);
    });
  }

  function buildCharStats() {
    var host = $('cStats');
    host.innerHTML = '';
    RA.CHAR_STATS.forEach(function (st) {
      var li = document.createElement('li');
      li.className = 'stat-row char-stat-row';
      li.dataset.cstat = st.key;
      li.innerHTML =
        '<span class="sr-label">' + st.label + '<small>' + st.en + '</small></span>' +
        '<span class="sr-bar"><i></i></span>' +
        '<span class="sr-total">0</span>';
      host.appendChild(li);
    });
  }

  function refreshChar() {
    var c = character(), g = gradeOf(c.grade);
    $('cGrade').textContent = g.en + ' · ' + g.kr;
    $('cGrade').style.setProperty('--grade', g.color);
    $('cRole').textContent = c.role;
    $('cName').textContent = c.nameKr;
    $('cNameEn').textContent = c.nameEn;
    $('cRoleEn').textContent = c.roleEn;
    $('cLore').textContent = c.lore;
    $('charGrade').textContent = g.en + ' · ' + g.kr;
    $('charGrade').style.setProperty('--grade', g.color);
    $('charFrame').style.setProperty('--grade', g.color);

    qsa('.char-stat-row', $('cStats')).forEach(function (li) {
      var key = li.dataset.cstat, v = c.stats[key];
      li.querySelector('.sr-bar i').style.width = v + '%';
      li.querySelector('.sr-total').textContent = v;
      li.classList.toggle('is-top', v >= 90);
    });

    qsa('.char-card', $('charRoster')).forEach(function (el) {
      var on = el.dataset.char === c.id;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    qsa('#exprSwitch button').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.expr === state.expr);
    });
    var exprKr = { neutral: '무표정', smile: '미소', determined: '결의' }[state.expr];
    $('cExprName').textContent = exprKr;
    $('cExprNote').textContent = exprKr + ' — ' + captionFor(c, state.expr);
    $('charCaption').textContent = captionFor(c, state.expr);
    var smileCaption = state.expr === 'smile';
    $('charCaption').classList.toggle('is-smile', smileCaption);
    $('smileBtnKr').textContent = state.expr === 'smile' ? '다시 미소 짓기' : '미소 짓기';

    $('charTurntable').classList.toggle('zoomed', state.zoom);
    $('zoomBtn').textContent = state.zoom ? '⊖ 원래 크기' : '⊕ 클로즈업';
    $('zoomBtn').setAttribute('aria-pressed', state.zoom ? 'true' : 'false');
  }

  function captionFor(c, expr) {
    if (expr === 'smile') return c.smileCaption;
    if (expr === 'determined') return c.determinedCaption;
    return c.neutralCaption;
  }

  function applyCharImages() {
    var c = character();
    $('charImgBase').src = 'assets/characters/' + c.id + '_neutral.webp';
    $('charImgBase').alt = '';
    var top = $('charImgTop');
    top.src = 'assets/characters/' + c.id + '_' + (state.expr === 'neutral' ? 'smile' : state.expr) + '.webp';
    top.alt = c.nameKr + ' — ' + captionFor(c, state.expr);
    $('charTurntable').classList.toggle('expr-on', state.expr !== 'neutral');
  }

  function charPalette() {
    var c = character();
    return c.gender === 'f'
      ? { rgb: [255, 190, 208], mode: 'petals' }
      : { rgb: [243, 217, 138], mode: 'spark' };
  }
  function charAuraRgb() {
    var c = character();
    return c.gender === 'f' ? [255, 170, 196] : [243, 217, 138];
  }

  function selectChar(id, opts) {
    opts = opts || {};
    if (!RA.CHARACTERS.some(function (x) { return x.id === id; })) return;
    var changed = state.charId !== id;
    state.charId = id;
    if (!opts.keepExpr) {
      state.expr = 'neutral';           // start neutral…
      state.zoom = true;                // …then zoom + smile
    }
    applyCharImages();
    refreshChar();
    var c = character();
    var aura = charAuraRgb();
    $('charFrame').style.setProperty('--aura', aura.join(','));
    charAmbient.setPalette({ rgb: aura, mode: c.gender === 'f' ? 'petals' : 'dust' });
    charFront.setPalette(c.gender === 'f' ? { rgb: [255, 190, 208], mode: 'petals' } : { rgb: [243, 217, 138], mode: 'spark' });

    if (opts.silent) { save(); return; }

    charTT.spin(2, 1500);
    if (changed) RA.sfx.select();
    charAmbient.burst(14, { rgb: aura });
    pulse($('charFrame'), 'flash-soft');

    if (!opts.keepExpr) {
      $('charFrame').classList.add('is-flipping');
      setTimeout(function () { $('charFrame').classList.remove('is-flipping'); }, 900);
      setTimeout(function () {
        if (state.charId === id) celebrateSmile(true);
      }, 950);
    }
    save();
  }

  function celebrateSmile(alsoSetExpr) {
    var c = character();
    if (alsoSetExpr) {
      state.expr = 'smile';
      applyCharImages();
      refreshChar();
    }
    var aura = charAuraRgb();
    RA.sfx.smile();
    charFront.burst(26, { rgb: c.gender === 'f' ? [255, 170, 200] : [255, 226, 150], type: c.gender === 'f' ? 'petal' : 'spark' });
    charAmbient.burst(20, { rgb: aura });
    pulse($('charFrame'), 'flash-soft');
    var pill = $('charCaption');
    pill.classList.remove('celebrate'); void pill.offsetWidth; pill.classList.add('celebrate');
    save();
  }

  function setExpr(expr) {
    if (['neutral', 'smile', 'determined'].indexOf(expr) < 0) return;
    var changed = state.expr !== expr;
    state.expr = expr;
    applyCharImages();
    refreshChar();
    if (changed) RA.sfx.select();
    if (expr === 'smile') celebrateSmile(false);
    else {
      var c = character();
      charFront.burst(10, { rgb: charAuraRgb(), type: c.gender === 'f' ? 'petal' : 'spark' });
    }
    save();
  }

  function toggleZoom() {
    state.zoom = !state.zoom;
    refreshChar();
    RA.sfx.select();
    save();
  }

  /* ── Tabs ─────────────────────────────────────────────── */
  function switchTab(tab, opts) {
    if (tab !== 'hanbok' && tab !== 'swords') tab = 'swords';
    state.tab = tab;
    qsa('.tab').forEach(function (b) {
      var on = b.dataset.tab === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    $('view-swords').hidden = tab !== 'swords';
    $('view-hanbok').hidden = tab !== 'hanbok';
    $('view-swords').classList.toggle('is-active', tab === 'swords');
    $('view-hanbok').classList.toggle('is-active', tab === 'hanbok');
    if (!opts || !opts.noHash) {
      try { history.replaceState(null, '', '#' + tab); } catch (e) {}
    }
    // let canvases re-measure
    setTimeout(function () {
      if (tab === 'swords') { if (swordAmbient._ro) swordAmbient._resize(); }
      else { if (charAmbient._ro) charAmbient._resize(); if (charFront._ro) charFront._resize(); }
    }, 30);
    save();
  }

  /* ── Init ─────────────────────────────────────────────── */
  function init() {
    load();

    buildSwordRoster();
    buildNorigaeGrid();
    buildStatRows();
    buildPips();
    buildCharRoster();
    buildCharStats();

    swordAmbient = new RA.AmbientFX($('ambientCanvas'));
    charAmbient = new RA.AmbientFX($('charAmbientCanvas'));
    charFront = new RA.AmbientFX($('charBurstCanvas'));
    slashFx = new RA.SlashFX($('slashCanvas'));

    swordTT = new Turntable({ el: $('sword3d'), surface: $('swordFrame'), ampY: 12, ampX: 2.6, speed: 0.00052 });
    swordTT.onDrag = function () { $('dragHint').classList.add('is-hidden'); };
    charTT = new Turntable({ el: $('char3d'), surface: $('charFrame'), ampY: 10, ampX: 1.8, speed: 0.00048 });
    charTT.onDrag = function () {};

    // initial sword
    var tier0 = RA.tierFor(lv(), state.norigae);
    swordAmbient.setPalette({ rgb: tier0.rgb, mode: 'dust' });
    swordAmbient.start();

    var c0 = character();
    charAmbient.setPalette({ rgb: charAuraRgb(), mode: c0.gender === 'f' ? 'petals' : 'dust' });
    charAmbient.start();
    charFront.setPalette(c0.gender === 'f' ? { rgb: [255, 190, 208], mode: 'petals' } : { rgb: [243, 217, 138], mode: 'spark' });
    charFront.start();

    applySwordImage();
    selectSword(state.swordId, { silent: true });
    applyCharImages();
    $('charFrame').classList.toggle('is-flipping', false);
    refreshChar();
    $('charFrame').style.setProperty('--aura', charAuraRgb().join(','));

    // events — swords
    $('slashBtn').addEventListener('click', slash);
    $('spinBtn').addEventListener('click', function () { swordTT.spin(2); RA.sfx.select(); });
    $('upBtn').addEventListener('click', function () { setUpgrade(lv() + 1); });
    $('upMaxBtn').addEventListener('click', function () { setUpgrade(RA.MAX_LEVEL); });
    $('upResetBtn').addEventListener('click', function () { setUpgrade(0); });

    // events — characters
    $('smileBtn').addEventListener('click', function () { celebrateSmile(true); });
    $('zoomBtn').addEventListener('click', toggleZoom);
    $('charSpinBtn').addEventListener('click', function () { charTT.spin(2); RA.sfx.select(); });
    qsa('#exprSwitch button').forEach(function (b) {
      b.addEventListener('click', function () { setExpr(b.dataset.expr); });
    });

    // tabs
    qsa('.tab').forEach(function (b) {
      b.addEventListener('click', function () { switchTab(b.dataset.tab); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          var next = b.dataset.tab === 'swords' ? 'hanbok' : 'swords';
          switchTab(next);
          $(next === 'swords' ? 'tab-swords' : 'tab-hanbok').focus();
        }
      });
    });
    $('brandHome').addEventListener('click', function (e) { e.preventDefault(); switchTab('swords'); });

    // sound
    var st = $('soundToggle');
    function paintSound() {
      var on = RA.sfx.isOn();
      st.classList.toggle('is-off', !on);
      st.setAttribute('aria-pressed', on ? 'true' : 'false');
      $('soundLabel').textContent = on ? 'SOUND ON' : 'SOUND OFF';
    }
    st.addEventListener('click', function () { RA.sfx.toggle(); paintSound(); });
    paintSound();

    // initial tab from hash
    var hash = (location.hash || '').replace('#', '');
    switchTab(hash === 'hanbok' ? 'hanbok' : 'swords', { noHash: true });

    // preload neighbour assets
    RA.SWORDS.forEach(function (s) { var i = new Image(); i.src = s.img; });
    RA.CHARACTERS.forEach(function (c) {
      ['neutral', 'smile', 'determined'].forEach(function (e) { var i = new Image(); i.src = 'assets/characters/' + c.id + '_' + e + '.webp'; });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
