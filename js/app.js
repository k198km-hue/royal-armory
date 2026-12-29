/* Royal Armory — interactive showcase controller (English-first · EN/KO toggle · outfit change) */
(function () {
  'use strict';
  var RA = window.RA;
  var $ = function (id) { return document.getElementById(id); };
  var qsa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ── i18n dictionary (default: en) ────────────────────── */
  var I18N = {
    docTitle: { en: 'Royal Armory — Joseon Royal Swords & Modern Hanbok Models | Ivy Studio', kr: 'Royal Armory — 조선의 名劍 · 한복 쇼케이스 | IVY STUDIO' },
    brandTag: { en: 'Joseon Swords · Royal Hanbok', kr: '조선의 名劍 · 王室의 寶劍' },
    tabSwords: { en: 'Royal Swords', kr: '조선의 검' },
    tabSwordsSub: { en: 'JOSEON BLADES', kr: 'ROYAL SWORDS' },
    tabHanbok: { en: 'Hanbok Models', kr: '한복 모델' },
    tabHanbokSub: { en: 'ROYAL FUSION', kr: 'HANBOK MODELS' },
    soundOn: { en: 'SOUND ON', kr: 'SOUND ON' },
    soundOff: { en: 'SOUND OFF', kr: 'SOUND OFF' },
    topBuySwords: { en: 'Buy Swords · $7.99', kr: '검 세트 · $7.99' },
    topBuyHanbok: { en: 'Buy Hanbok · $7.99', kr: '한복 세트 · $7.99' },
    mobileBuySwords: { en: 'Buy Sword Pack · $7.99 ↗', kr: '검 에셋팩 구매 · $7.99 ↗' },
    mobileBuyHanbok: { en: 'Buy Hanbok Pack · $7.99 ↗', kr: '한복 에셋팩 구매 · $7.99 ↗' },
    swordEyebrow: { en: 'VOL. II — JOSEON ROYAL ARMORY', kr: 'VOL. II — JOSEON ROYAL ARMORY' },
    swordH1: { en: 'The Royal <em>Swords</em>', kr: '조선의 <em>名劍</em>' },
    swordH1Sub: { en: '조선의 名劍', kr: 'Royal Armory' },
    swordLede: {
      en: 'Tap any sword to <b>spin it 360°</b>. Upgrade to <b>+10</b>, equip a <b>scabbard norigae</b>, then hit <b>Slash</b> to unleash a blade-energy burst.',
      kr: '카드를 누르면 <b>360° 회전</b>. <b>+10 강화</b>와 <b>검집 노리개</b>로 능력치를 올리고 <b>[휘두르기]</b>로 검기를 폭발시켜 보세요.'
    },
    dragHint: { en: 'Drag to rotate', kr: '드래그하여 회전' },
    slashMain: { en: 'Slash', kr: '휘두르기' },
    slashSub: { en: 'BLADE BURST', kr: '검기 발동' },
    spinBtn: { en: '⟳ 360° Spin', kr: '⟳ 360° 회전' },
    upgradeTitle: { en: 'Upgrade', kr: '강화' },
    upgradeSub: { en: 'ENHANCE', kr: 'UPGRADE' },
    upBtn: { en: '✦ +1 Upgrade', kr: '✦ +1 강화' },
    upMaxBtn: { en: '+10 Max', kr: '+10 완강' },
    upResetBtn: { en: 'Reset', kr: '초기화' },
    norTitle: { en: 'Scabbard Norigae', kr: '검집 노리개' },
    norSub: { en: 'SCABBARD CHARM', kr: 'SCABBARD NORIGAE' },
    statsTitle: { en: 'Stats', kr: '능력치' },
    statsSub: { en: 'STATS', kr: 'STATS' },
    legendBase: { en: 'Base', kr: '기본' },
    legendUp: { en: 'Upgrade', kr: '강화' },
    legendNor: { en: 'Norigae', kr: '노리개' },
    powerLabel: { en: 'Strike Power', kr: '일격 파워' },
    ppLabel: { en: 'STRIKE POWER', kr: '일격 파워' },
    swordBuyTitle: { en: 'Get the Sword Pack — $7.99', kr: '검 세트 구매 — $7.99' },
    swordBuySub: { en: 'Joseon Royal Armory — Swords & Norigae Vol.1 · instant download ↗', kr: '조선 왕실 명검 · 노리개 Vol.1 · 즉시 다운로드 ↗' },
    samplerSwords: { en: 'Try the free sampler first ↗', kr: '무료 샘플러 먼저 받아보기 ↗' },
    hanbokEyebrow: { en: 'VOL. I — MODERN HANBOK · ROYAL FUSION', kr: 'VOL. I — MODERN HANBOK · ROYAL FUSION' },
    hanbokH1: { en: 'The Hanbok <em>Collection</em>', kr: '한복 모델 <em>4인</em>' },
    hanbokH1Sub: { en: 'ROYAL COURT EDITION', kr: 'Hanbok Models' },
    hanbokLede: {
      en: 'Tap a model to <b>spin 360°</b> and <b>zoom in close</b>. Switch expressions, then <b>change outfits</b> and watch the hanbok transform live on stage.',
      kr: '카드를 누르면 <b>360° 회전</b>과 <b>클로즈업</b>, 그리고 <b>매혹적인 미소</b> · <b>꽃미남 미소</b>로 변합니다. 이제 <b>한복 갈아입기</b>까지 — 무대에서 바로 옷이 바뀝니다.'
    },
    smileDo: { en: 'Smile', kr: '미소 짓기' },
    smileAgain: { en: 'Smile Again', kr: '다시 미소 짓기' },
    smileSub: { en: 'ENCHANTING', kr: 'SMILE' },
    zoomIn: { en: '⊕ Close-up', kr: '⊕ 클로즈업' },
    zoomOut: { en: '⊖ Zoom Out', kr: '⊖ 원래 크기' },
    charSpinBtn: { en: '⟳ 360° Spin', kr: '⟳ 360° 회전' },
    exprTitle: { en: 'Expression', kr: '표정' },
    exprSub: { en: 'MOOD', kr: 'EXPRESSION' },
    exprNeutral: { en: 'Neutral', kr: '무표정' },
    exprSmile: { en: 'Smile', kr: '미소' },
    exprFierce: { en: 'Fierce', kr: '결의' },
    outfitTitle: { en: 'Change Outfit', kr: '한복 갈아입기' },
    outfitSub: { en: 'TRY ON HANBOK', kr: '입어보기' },
    outfitBuyTitle: { en: 'Buy Pack — $7.99', kr: '에셋팩 구매 — $7.99' },
    outfitBuySub: { en: 'Unlock every outfit, expression & asset · instant download ↗', kr: '모든 한복·표정·에셋까지 즉시 다운로드 ↗' },
    buyTitle: { en: 'Buy on itch.io — $7.99', kr: 'itch.io에서 구매 — $7.99' },
    buySub: { en: 'Modern Hanbok — Royal Fusion Vol.1 · instant download ↗', kr: 'Modern Hanbok — Royal Fusion Vol.1 · 즉시 다운로드 ↗' },
    samplerHanbok: { en: 'Download the free sampler ↗', kr: '무료 샘플러 먼저 받아보기 ↗' },
    footTag: { en: 'Royal Armory — Joseon Royal Swords & Modern Hanbok Royal Fusion', kr: 'Royal Armory — 조선의 名劍 & Modern Hanbok Royal Fusion Vol.1 쇼케이스' },
    footSeal: { en: 'Kim Nam Jin Seal · Digital ownership signature', kr: '김남진 인장 · 디지털 소유권 서명' },
    metaAtk: { en: 'ATK', kr: '공격력' },
    metaAura: { en: 'AURA', kr: '검기' },
    metaCharm: { en: 'CHARM', kr: '매력' },
    auraWord: { en: 'AURA', kr: '검기' },
    baseWord: { en: 'Base', kr: '기본' },
    upgradeWord: { en: 'Upgrade', kr: '강화' },
    norigaeWord: { en: 'Norigae', kr: '노리개' }
  };

  /* ── persisted state ──────────────────────────────────── */
  var state = {
    lang: 'en',
    tab: 'swords',
    swordId: 'sain_geom',
    levels: { sain_geom: 0, hwando: 0, byeol_ungeom: 0, gundo: 0 },
    norigae: 'none',
    charId: 'seoyeon',
    expr: 'smile',
    zoom: false,
    outfits: { seoyeon: 'royallong', hana: 'vol1', jaehyun: 'vol1', minjun: 'vol1' }
  };
  function lv() { return state.levels[state.swordId] || 0; }
  var STORE_KEY = 'ra.showcase.v2';

  function L(en, kr) { return state.lang === 'ko' ? kr : en; }
  function T(key) { var v = I18N[key]; return v ? (state.lang === 'ko' ? v.kr : v.en) : key; }

  function applyStaticI18n() {
    qsa('[data-i18n]').forEach(function (el) { el.textContent = T(el.getAttribute('data-i18n')); });
    qsa('[data-i18n-html]').forEach(function (el) { el.innerHTML = T(el.getAttribute('data-i18n-html')); });
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (s.lang === 'ko' || s.lang === 'en') state.lang = s.lang;
      if (RA.SWORDS.some(function (x) { return x.id === s.swordId; })) state.swordId = s.swordId;
      if (s.levels && typeof s.levels === 'object') {
        RA.SWORDS.forEach(function (x) {
          if (typeof s.levels[x.id] === 'number') state.levels[x.id] = Math.max(0, Math.min(RA.MAX_LEVEL, Math.round(s.levels[x.id])));
        });
      }
      if (RA.NORIGAES.some(function (x) { return x.id === s.norigae; })) state.norigae = s.norigae;
      if (RA.CHARACTERS.some(function (x) { return x.id === s.charId; })) state.charId = s.charId;
      if (['neutral', 'smile', 'determined'].indexOf(s.expr) >= 0) state.expr = s.expr;
      if (s.outfits && typeof s.outfits === 'object') {
        RA.CHARACTERS.forEach(function (c) {
          var oid = s.outfits[c.id];
          if (RA.OUTFITS[c.id] && RA.OUTFITS[c.id].some(function (o) { return o.id === oid; })) state.outfits[c.id] = oid;
        });
      }
      state.zoom = !!s.zoom;
      if (s.tab === 'hanbok' || s.tab === 'swords') state.tab = s.tab;
    } catch (e) {}
  }

  function sword() { return RA.SWORDS.filter(function (x) { return x.id === state.swordId; })[0] || RA.SWORDS[0]; }
  function norigae() { return RA.NORIGAES.filter(function (x) { return x.id === state.norigae; })[0] || RA.NORIGAES[0]; }
  function character() { return RA.CHARACTERS.filter(function (x) { return x.id === state.charId; })[0] || RA.CHARACTERS[0]; }
  function gradeOf(g) { return RA.GRADES[g] || RA.GRADES.Common; }
  function swordName(s) { return L(s.nameEn, s.nameKr); }
  function charName(c) { return L(c.nameEn, c.nameKr); }
  function outfitList(c) { return RA.OUTFITS[c.id] || []; }
  function outfitById(c, oid) {
    var list = outfitList(c);
    return list.filter(function (o) { return o.id === oid; })[0] || list[0];
  }
  function currentOutfit() {
    var c = character();
    var oid = state.outfits[c.id];
    if (!outfitList(c).some(function (o) { return o.id === oid; })) oid = RA.DEFAULT_OUTFIT[c.id] || (outfitList(c)[0] && outfitList(c)[0].id);
    return outfitById(c, oid);
  }
  function charImgSrc(c, o, expr) {
    if (o.id === 'vol1') return 'assets/characters/' + c.id + '_' + expr + '.webp';
    return 'assets/characters/outfits/' + c.id + '_' + o.id + '_' + expr + '.webp';
  }
  function charThumbSrc(c, o) {
    if (o.id === 'vol1') return 'assets/characters/' + c.id + '_thumb.webp';
    return 'assets/characters/outfits/' + c.id + '_' + o.id + '_thumb.webp';
  }

  /* ── Turntable (3D rotate: click-spin, drag, idle sway) ── */
  function Turntable(opts) {
    this.el = opts.el;
    this.surface = opts.surface;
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
    var end = function () {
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
      var titleFirst = L(s.titleEn, s.title).split(' · ')[0];
      b.innerHTML =
        '<span class="rc-index">0' + (i + 1) + '</span>' +
        '<span class="rc-thumb"><img src="' + s.imgWebp + '" alt="' + swordName(s) + '" loading="lazy"></span>' +
        '<span class="rc-body">' +
          '<span class="rc-grade">' + g.en + ' · ' + titleFirst + '</span>' +
          '<strong class="rc-name">' + swordName(s) + '</strong>' +
          '<span class="rc-en">' + s.nameHanja + ' · ' + L(s.nameKr, s.nameEn) + '</span>' +
          '<span class="rc-meta">' + T('metaAtk') + ' ' + s.base.atk + ' · ' + T('metaAura') + ' ' + s.base.aura + '</span>' +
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
        ? '<img src="' + n.icon + '" alt="' + L(n.nameEn, n.nameKr) + '" loading="lazy">'
        : '<i class="none-glyph" aria-hidden="true"></i>';
      var shortName = L(n.tileEn, n.tileKr);
      b.title = L(n.nameEn, n.nameKr) + (n.short && n.id !== 'none' ? ' — ' + L(n.shortEn, n.short) : '');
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
        '<span class="sr-label">' + L(st.labelEn, st.label) + '<small>' + st.en + '</small></span>' +
        '<span class="sr-parts">' +
          '<i class="sr-base" title="' + T('baseWord') + '">0</i>' +
          '<i class="sr-up" title="' + T('upgradeWord') + '">+0</i>' +
          '<i class="sr-nor" title="' + T('norigaeWord') + '">+0</i>' +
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

  function paintSwordRosterActive() {
    qsa('.sword-card', $('swordRoster')).forEach(function (c) {
      var on = c.dataset.sword === state.swordId;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function refreshSword(opts) {
    opts = opts || {};
    var s = sword(), g = gradeOf(s.grade), nor = norigae();
    var tier = RA.tierFor(lv(), state.norigae);
    var stats = RA.totalStats(s, lv(), state.norigae);
    var power = RA.slashPower(s, lv(), state.norigae);
    var pBase = RA.slashPower(s, 0, 'none');
    var pLv = RA.slashPower(s, lv(), 'none');
    var tierName = L(tier.nameEn || tier.name, tier.name);

    // stage vars
    var frame = $('swordFrame');
    frame.style.setProperty('--aura', tier.rgb.join(','));
    frame.style.setProperty('--grade', g.color);

    // badges
    $('stageGrade').textContent = g.en + ' · ' + g.kr;
    $('stageGrade').style.setProperty('--grade', g.color);
    $('stageLevel').textContent = '+' + lv();
    $('stageLevel').classList.toggle('is-max', lv() >= RA.MAX_LEVEL);
    $('stageTier').innerHTML = T('auraWord') + ' · ' + tierName + (tier.royal ? ' <em>✦</em>' : '');
    $('stageTier').style.setProperty('--aura', tier.rgb.join(','));

    // detail head
    $('dGrade').textContent = g.en + ' · ' + g.kr;
    $('dGrade').style.setProperty('--grade', g.color);
    $('dTitle').textContent = L(s.titleEn, s.title);
    $('dName').textContent = swordName(s);
    $('dHanja').textContent = s.nameHanja;
    $('dNameEn').textContent = L(s.nameKr, s.nameEn);
    $('dLore').textContent = L(s.loreEn, s.lore);
    $('swordImg').alt = swordName(s) + ' — ' + L(s.nameKr, s.nameEn);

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
      if (!r) return;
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
    $('dPowerSub').innerHTML = state.lang === 'ko'
      ? '기본 <b>' + RA.fmt(pBase) + '</b> · 강화 +' + lv() + ' 기여 <b>+' + RA.fmt(pLv - pBase) + '</b> · 노리개 기여 <b>+' + RA.fmt(power - pLv) + '</b>'
      : 'Base <b>' + RA.fmt(pBase) + '</b> · Upgrade +' + lv() + ' <b>+' + RA.fmt(pLv - pBase) + '</b> · Norigae <b>+' + RA.fmt(power - pLv) + '</b>';

    // norigae tiles
    qsa('.nor-tile', $('norigaeGrid')).forEach(function (t) {
      var on = t.dataset.norigae === state.norigae;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    $('dNorName').textContent = L(nor.nameEn, nor.nameKr);
    $('dNorName').style.setProperty('--grade', nor.grade ? gradeOf(nor.grade).color : '#8f97ad');
    $('norDetail').innerHTML = nor.id === 'none'
      ? '<span class="nor-desc">' + L(nor.descEn, nor.desc) + '</span>'
      : '<span class="nor-desc">' + L(nor.descEn, nor.desc) + '</span><span class="nor-bonus-line">✦ ' + L(nor.shortEn, nor.short) + '</span>';

    // equipped ornament on stage
    var mount = $('norigaeMount'), img = $('equippedNorigae');
    if (nor.id === 'none') {
      mount.classList.add('is-hidden');
      mount.classList.remove('is-on');
    } else {
      mount.classList.remove('is-hidden');
      if (img.getAttribute('src') !== nor.icon) img.src = nor.icon;
      img.alt = L(nor.nameEn, nor.nameKr);
    }
    mount.dataset.norigae = nor.id;
    mount.style.setProperty('--nor-glow', nor.id === 'royal' ? '243,217,138' : nor.id === 'jade' ? '120,235,190' : nor.id === 'midnight' ? '150,164,255' : '255,150,120');
  }

  /* ── Sword select / upgrade / norigae ─────────────────── */
  function applySwordImage() {
    var s = sword();
    var img = $('swordImg');
    img.src = s.img;
    img.alt = swordName(s) + ' — ' + L(s.nameKr, s.nameEn);
  }

  function selectSword(id, opts) {
    opts = opts || {};
    if (!RA.SWORDS.some(function (x) { return x.id === id; })) return;
    var changed = state.swordId !== id;
    state.swordId = id;
    applySwordImage();
    paintSwordRosterActive();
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
      tierKey: tier.key, name: L(tier.nameEn || tier.name, tier.name),
      royal: !!tier.royal, jade: !!tier.jade || nor.effect === 'jade',
      crimson: !!tier.crimson || nor.effect === 'crimson', pierce: !!tier.pierce || nor.effect === 'midnight'
    };

    var frame = $('swordFrame'), swing = $('swordSwing');
    frame.classList.add('is-slashing');
    swing.classList.remove('slashing'); void swing.offsetWidth; swing.classList.add('slashing');
    $('slashBtn').disabled = true; $('slashBtn').classList.add('is-busy');

    slashFx.play(spec);
    RA.sfx.slash(lv(), !!tier.dragon);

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
    var tierName = L(tier.nameEn || tier.name, tier.name);
    var norName = L(d.nor.nameEn, d.nor.nameKr);
    $('ppTier').innerHTML = T('auraWord') + ' · <b>' + tierName + '</b> <span>' + tier.hanja + '</span>' + (d.nor.id !== 'none' ? '<em> · ' + norName + '</em>' : '');
    $('ppTier').style.setProperty('--aura', tier.rgb.join(','));
    $('ppValue').style.setProperty('--aura', tier.rgb.join(','));
    $('ppDetail').textContent = state.lang === 'ko'
      ? '공격력 ' + RA.fmt(d.stats.atk.total) + ' · 검기 ' + RA.fmt(d.stats.aura.total) +
        ' · 치명타 ' + RA.fmt(d.stats.crit.total) + '% · 관통 ' + RA.fmt(d.stats.pen.total) + '%' +
        ' · 보스 ' + RA.fmt(d.stats.boss.total) + '% · 행운 ' + RA.fmt(d.stats.luck.total)
      : 'ATK ' + RA.fmt(d.stats.atk.total) + ' · Aura ' + RA.fmt(d.stats.aura.total) +
        ' · Crit ' + RA.fmt(d.stats.crit.total) + '% · Pierce ' + RA.fmt(d.stats.pen.total) + '%' +
        ' · Boss ' + RA.fmt(d.stats.boss.total) + '% · Luck ' + RA.fmt(d.stats.luck.total);
    $('ppBonus').innerHTML = state.lang === 'ko'
      ? '기본 ' + RA.fmt(d.pBase) +
        ' <i>→</i> 강화 +' + d.level + ' 기여 <b>+' + RA.fmt(d.pLv - d.pBase) + '</b>' +
        ' <i>→</i> 노리개 기여 <b>+' + RA.fmt(d.power - d.pLv) + '</b>'
      : 'Base ' + RA.fmt(d.pBase) +
        ' <i>→</i> Upgrade +' + d.level + ' <b>+' + RA.fmt(d.pLv - d.pBase) + '</b>' +
        ' <i>→</i> Norigae <b>+' + RA.fmt(d.power - d.pLv) + '</b>';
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
        '<span class="rc-thumb"><img src="assets/characters/' + c.id + '_thumb.webp" alt="' + charName(c) + '" loading="lazy"></span>' +
        '<span class="rc-body">' +
          '<span class="rc-grade">' + g.en + ' · ' + L(c.roleEn, c.role) + '</span>' +
          '<strong class="rc-name">' + charName(c) + '</strong>' +
          '<span class="rc-en">' + L(c.nameKr, c.nameEn) + '</span>' +
          '<span class="rc-meta">' + T('metaCharm') + ' ' + c.stats.charm + ' · ' + captionFor(c, 'smile') + '</span>' +
        '</span>' +
        '<span class="rc-go" aria-hidden="true">→</span>';
      b.addEventListener('click', function () { selectChar(c.id); });
      host.appendChild(b);
    });
    paintCharRosterActive();
  }

  function paintCharRosterActive() {
    qsa('.char-card', $('charRoster')).forEach(function (el) {
      var on = el.dataset.char === state.charId;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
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
        '<span class="sr-label">' + L(st.labelEn, st.label) + '<small>' + st.en + '</small></span>' +
        '<span class="sr-bar"><i></i></span>' +
        '<span class="sr-total">0</span>';
      host.appendChild(li);
    });
  }

  function buildOutfitGrid() {
    var host = $('outfitGrid');
    if (!host) return;
    var c = character();
    host.innerHTML = '';
    outfitList(c).forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'outfit-tile';
      b.dataset.outfit = o.id;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.title = L(o.nameEn, o.nameKr) + ' — ' + L(o.descEn, o.descKr);
      b.innerHTML =
        '<span class="of-thumb"><img src="' + charThumbSrc(c, o) + '" alt="" loading="lazy">' +
          (o.isNew ? '<span class="of-new">NEW</span>' : '') +
        '</span>' +
        '<span class="of-name">' + L(o.nameEn, o.nameKr) + '</span>';
      b.addEventListener('click', function () { setOutfit(o.id); });
      host.appendChild(b);
    });
  }

  function refreshOutfit() {
    var o = currentOutfit();
    var c = character();
    qsa('.outfit-tile', $('outfitGrid')).forEach(function (t) {
      var on = t.dataset.outfit === o.id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    $('cOutfitName').textContent = L(o.nameEn, o.nameKr);
    $('cOutfitName').style.setProperty('--grade', gradeOf(o.grade).color);
    $('cOutfitDesc').textContent = L(o.descEn, o.descKr);
    // per-char outfit signature for easy testing / state
    $('outfitBlock').dataset.outfit = o.id;
    $('outfitBlock').dataset.char = c.id;
    $('outfitBlock').dataset.count = String(outfitList(c).length);
  }

  function exprLabel(expr) {
    if (expr === 'determined') return T('exprFierce');
    if (expr === 'smile') return T('exprSmile');
    return T('exprNeutral');
  }

  function refreshChar() {
    var c = character(), g = gradeOf(c.grade);
    $('cGrade').textContent = g.en + ' · ' + g.kr;
    $('cGrade').style.setProperty('--grade', g.color);
    $('cRole').textContent = L(c.roleEn, c.role);
    $('cName').textContent = charName(c);
    $('cNameAlt').textContent = L(c.nameKr, c.nameEn);
    $('cRoleEn').textContent = c.roleEn;
    $('cLore').textContent = L(c.loreEn, c.lore);
    $('charGrade').textContent = g.en + ' · ' + g.kr;
    $('charGrade').style.setProperty('--grade', g.color);
    $('charFrame').style.setProperty('--grade', g.color);

    qsa('.char-stat-row', $('cStats')).forEach(function (li) {
      var key = li.dataset.cstat, v = c.stats[key];
      li.querySelector('.sr-bar i').style.width = v + '%';
      li.querySelector('.sr-total').textContent = v;
      li.classList.toggle('is-top', v >= 90);
    });

    paintCharRosterActive();

    qsa('#exprSwitch button').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.expr === state.expr);
    });
    $('cExprName').textContent = exprLabel(state.expr);
    $('cExprNote').textContent = exprLabel(state.expr) + ' — ' + captionFor(c, state.expr);
    $('charCaption').textContent = captionFor(c, state.expr);
    $('charCaption').classList.toggle('is-smile', state.expr === 'smile');
    $('smileBtnKr').textContent = state.expr === 'smile' ? T('smileAgain') : T('smileDo');

    $('charTurntable').classList.toggle('zoomed', state.zoom);
    $('zoomBtn').textContent = state.zoom ? T('zoomOut') : T('zoomIn');
    $('zoomBtn').setAttribute('aria-pressed', state.zoom ? 'true' : 'false');

    refreshOutfit();
  }

  function captionFor(c, expr) {
    if (expr === 'smile') return L(c.smileCaptionEn, c.smileCaption);
    if (expr === 'determined') return L(c.determinedCaptionEn, c.determinedCaption);
    return L(c.neutralCaptionEn, c.neutralCaption);
  }

  function applyCharImages() {
    var c = character();
    var o = currentOutfit();
    var base = $('charImgBase');
    var top = $('charImgTop');
    base.src = charImgSrc(c, o, 'neutral');
    base.alt = '';
    var topExpr = state.expr === 'neutral' ? 'smile' : state.expr;
    top.src = charImgSrc(c, o, topExpr);
    top.alt = charName(c) + ' — ' + captionFor(c, state.expr);
    $('charTurntable').classList.toggle('expr-on', state.expr !== 'neutral');
    $('char3d').dataset.outfit = o.id;
    $('char3d').dataset.char = c.id;
    $('char3d').dataset.expr = state.expr;
  }

  function charAuraRgb() {
    var o = currentOutfit();
    if (o && o.aura) return o.aura;
    var c = character();
    return c.gender === 'f' ? [255, 170, 196] : [243, 217, 138];
  }
  function charPaletteMode() { return character().gender === 'f' ? 'petals' : 'spark'; }
  function applyCharPalette() {
    var aura = charAuraRgb();
    var mode = charPaletteMode();
    $('charFrame').style.setProperty('--aura', aura.join(','));
    charAmbient.setPalette({ rgb: aura, mode: mode === 'petals' ? 'petals' : 'dust' });
    charFront.setPalette({ rgb: aura, mode: mode });
  }

  function selectChar(id, opts) {
    opts = opts || {};
    if (!RA.CHARACTERS.some(function (x) { return x.id === id; })) return;
    var changed = state.charId !== id;
    state.charId = id;
    if (!outfitList(character()).some(function (o) { return o.id === state.outfits[id]; })) {
      state.outfits[id] = RA.DEFAULT_OUTFIT[id] || outfitList(character())[0].id;
    }
    if (!opts.keepExpr) {
      state.expr = 'neutral';           // start neutral…
      state.zoom = true;                // …then zoom + smile
    }
    buildOutfitGrid();
    applyCharImages();
    refreshChar();
    applyCharPalette();

    if (opts.silent) { save(); return; }

    charTT.spin(2, 1500);
    if (changed) RA.sfx.select();
    charAmbient.burst(14, { rgb: charAuraRgb() });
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

  var outfitCaptionTimer = null;
  function setOutfit(oid) {
    var c = character();
    if (!outfitList(c).some(function (o) { return o.id === oid; })) return;
    if (currentOutfit().id === oid) return;
    state.outfits[c.id] = oid;
    applyCharImages();
    refreshChar();
    applyCharPalette();

    var o = currentOutfit();
    var aura = charAuraRgb();
    RA.sfx.equip();
    charFront.burst(30, { rgb: aura, type: c.gender === 'f' ? 'petal' : 'spark' });
    charAmbient.burst(18, { rgb: aura });
    pulse($('charFrame'), 'flash-soft');
    var sweep = $('outfitSweep');
    if (sweep) { sweep.classList.remove('go'); void sweep.offsetWidth; sweep.classList.add('go'); }
    var el = $('char3d');
    el.classList.remove('outfit-swap'); void el.offsetWidth; el.classList.add('outfit-swap');

    // the stage pill announces the outfit name for a moment, then returns to the expression caption
    var pill = $('charCaption');
    pill.textContent = L(o.nameEn, o.nameKr);
    pill.classList.remove('celebrate'); void pill.offsetWidth; pill.classList.add('celebrate');
    if (outfitCaptionTimer) clearTimeout(outfitCaptionTimer);
    outfitCaptionTimer = setTimeout(function () {
      if (state.charId === c.id && currentOutfit().id === oid) {
        var pill2 = $('charCaption');
        pill2.textContent = captionFor(character(), state.expr);
        pill2.classList.toggle('is-smile', state.expr === 'smile');
      }
    }, 2000);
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
    charFront.burst(26, { rgb: aura, type: c.gender === 'f' ? 'petal' : 'spark' });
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

  /* ── Tabs & global chrome ─────────────────────────────── */
  function updateBuyLinks() {
    var isSwords = state.tab === 'swords';
    var url = isSwords ? RA.SWORDS_ITCH_URL : RA.ITCH_URL;
    var tb = $('topBuy'), mb = $('mobileBuyLink');
    if (tb) { tb.href = url; tb.textContent = T(isSwords ? 'topBuySwords' : 'topBuyHanbok'); }
    if (mb) { mb.href = url; mb.textContent = T(isSwords ? 'mobileBuySwords' : 'mobileBuyHanbok'); }
  }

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
    updateBuyLinks();
    setTimeout(function () {
      if (tab === 'swords') { if (swordAmbient._ro) swordAmbient._resize(); }
      else { if (charAmbient._ro) charAmbient._resize(); if (charFront._ro) charFront._resize(); }
    }, 30);
    save();
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'ko') return;
    if (state.lang === lang) return;
    state.lang = lang;
    document.documentElement.lang = lang;
    document.title = T('docTitle');
    qsa('#langSwitch button').forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    buildSwordRoster();
    buildNorigaeGrid();
    buildStatRows();
    paintSwordRosterActive();
    refreshSword();
    buildCharRoster();
    buildCharStats();
    buildOutfitGrid();
    refreshChar();
    paintSound();
    updateBuyLinks();
    save();
  }

  var paintSound = function () {};
  function initSound() {
    var st = $('soundToggle');
    paintSound = function () {
      var on = RA.sfx.isOn();
      st.classList.toggle('is-off', !on);
      st.setAttribute('aria-pressed', on ? 'true' : 'false');
      $('soundLabel').textContent = on ? T('soundOn') : T('soundOff');
    };
    st.addEventListener('click', function () { RA.sfx.toggle(); paintSound(); });
    paintSound();
  }

  /* ── Init ─────────────────────────────────────────────── */
  function init() {
    load();
    document.documentElement.lang = state.lang;
    document.title = T('docTitle');
    applyStaticI18n();
    qsa('#langSwitch button').forEach(function (b) {
      var on = b.dataset.lang === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    buildSwordRoster();
    buildNorigaeGrid();
    buildStatRows();
    buildPips();
    buildCharRoster();
    buildCharStats();
    buildOutfitGrid();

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

    charAmbient.start();
    charFront.start();
    applyCharPalette();

    applySwordImage();
    selectSword(state.swordId, { silent: true });
    applyCharImages();
    refreshChar();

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

    // language switch
    qsa('#langSwitch button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });

    // sound
    initSound();

    // initial tab from hash (#hanbok · #shop)
    var hash = (location.hash || '').replace('#', '');
    var startTab = (hash === 'hanbok' || hash === 'shop') ? 'hanbok' : 'swords';
    switchTab(startTab, { noHash: true });
    if (hash === 'shop') {
      setTimeout(function () {
        var b = $('outfitBuy');
        if (b && b.scrollIntoView) b.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 350);
    }

    // preload every asset (swords, characters, outfits) so swaps are instant
    RA.SWORDS.forEach(function (s) { var i = new Image(); i.src = s.img; });
    RA.CHARACTERS.forEach(function (c) {
      var o = outfitById(c, state.outfits[c.id]);
      var srcs = ['neutral', 'smile', 'determined'].map(function (e) { return charImgSrc(c, o, e); });
      RA.OUTFITS[c.id].forEach(function (oo) {
        ['neutral', 'smile', 'determined'].forEach(function (e) { srcs.push(charImgSrc(c, oo, e)); });
        srcs.push(charThumbSrc(c, oo));
      });
      srcs.forEach(function (src) { var i = new Image(); i.src = src; });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
