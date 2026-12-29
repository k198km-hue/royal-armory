/* Royal Armory — showcase data (swords, norigae, characters) */
window.RA = window.RA || {};

RA.MAX_LEVEL = 10;

RA.GRADES = {
  Royal:  { kr: '로열', en: 'ROYAL',  color: '#f3d98a', rgb: [243, 217, 138] },
  Epic:   { kr: '에픽', en: 'EPIC',   color: '#c9a5ff', rgb: [201, 165, 255] },
  Rare:   { kr: '레어', en: 'RARE',   color: '#8fc7ff', rgb: [143, 199, 255] },
  Common: { kr: '커먼', en: 'COMMON', color: '#b9c3d6', rgb: [185, 195, 214] }
};

/* ── 조선의 검 4종 ─────────────────────────────────────────── */
RA.SWORDS = [
  {
    id: 'sain_geom',
    nameKr: '사인검',
    nameHanja: '四寅劍',
    nameEn: 'Royal Sain-geom',
    title: '왕검 · 王劍',
    grade: 'Royal',
    img: 'assets/swords/png/sain_geom.png',
    imgWebp: 'assets/swords/png/sain_geom_480.webp',
    lore: '인(寅)의 해·달·일·시에 벼려낸 왕실의 사인검. 칼날에 북두칠성과 금룡이 깃들어, 어둠을 베면 별빛이 길을 밝힌다.',
    loreEn: 'Forged in the hour, day, month and year of the tiger — the Big Dipper and a golden dragon are inlaid along the blade.',
    base: { atk: 320, crit: 28, aura: 210, pen: 12, boss: 25, luck: 40 }
  },
  {
    id: 'hwando',
    nameKr: '대장군 환도',
    nameHanja: '大將軍 環刀',
    nameEn: "General's Hwando",
    title: '장군검 · 將軍劍',
    grade: 'Epic',
    img: 'assets/swords/png/hwando.png',
    imgWebp: 'assets/swords/png/hwando_480.webp',
    lore: '전장의 호랑이를 새긴 호랑이 고리의 환도. 한 번 휘두르면 천 군의 사기가 오른다.',
    loreEn: 'A curved general’s saber with a tiger-head guard and a jade ring pommel.',
    base: { atk: 240, crit: 18, aura: 160, pen: 10, boss: 18, luck: 30 }
  },
  {
    id: 'byeol_ungeom',
    nameKr: '별운검',
    nameHanja: '別雲劍',
    nameEn: 'Byeol-ungeom',
    title: '어사·호위검 · 別雲劍',
    grade: 'Rare',
    img: 'assets/swords/png/byeol_ungeom.png',
    imgWebp: 'assets/swords/png/byeol_ungeom_480.webp',
    lore: '임금의 곁을 지키는 별운청의 검. 구름과 별자리를 금으로 새겨, 그림자처럼 빠르고 정확하다.',
    loreEn: 'The sword of the royal bodyguard Byeol-uncheong — cloud scrolls and a star cluster inlaid in gold.',
    base: { atk: 180, crit: 14, aura: 110, pen: 8, boss: 12, luck: 24 }
  },
  {
    id: 'gundo',
    nameKr: '군도',
    nameHanja: '軍刀',
    nameEn: "Soldier's Gundo",
    title: '군사검 · 軍刀',
    grade: 'Common',
    img: 'assets/swords/png/gundo.png',
    imgWebp: 'assets/swords/png/gundo_480.webp',
    lore: '현장의 병사가 손때 묻혀 쓴 군도. 화려함은 없지만, 끝까지 손을 떠나지 않는 믿음직한 한 자루.',
    loreEn: 'A dependable infantry saber worn smooth by a soldier’s hand — plain, honest and always there at the end of the line.',
    base: { atk: 110, crit: 8, aura: 60, pen: 5, boss: 8, luck: 15 }
  }
];

/* ── 검집 노리개 5종 (장착 안 함 + 4종) ───────────────────── */
RA.NORIGAES = [
  {
    id: 'none',
    nameKr: '장착 안 함',
    nameEn: 'None',
    grade: null,
    icon: null,
    desc: '검집에 노리개를 달지 않습니다.',
    short: '노리개 없음',
    bonus: {},
    effect: null
  },
  {
    id: 'jade',
    nameKr: '비취 옥 노리개',
    nameEn: 'Imperial Jade Norigae',
    grade: 'Rare',
    icon: 'assets/norigae/norigae_jade_256.webp',
    desc: '청옥(靑玉)을 단 비취빛 노리개. 행운과 치명타, 검기에 스며든다.',
    short: '행운 +12 · 치명타 +5%p · 검기 +8',
    bonus: { luck: 12, crit: 5, aura: 8 },
    effect: 'jade',
    effectLabel: '비취빛 검기'
  },
  {
    id: 'crimson',
    nameKr: '홍금 대삼작 노리개',
    nameEn: 'Crimson Gold Norigae',
    grade: 'Epic',
    icon: 'assets/norigae/norigae_crimson_256.webp',
    desc: '홍색 비단 매듭과 금실이 흐르는 대삼작 노리개. 공격과 검기를 끌어올린다.',
    short: '공격력 +45 · 검기 +40',
    bonus: { atk: 45, aura: 40 },
    effect: 'crimson',
    effectLabel: '홍금 검기'
  },
  {
    id: 'midnight',
    nameKr: '미드나이트 용문 노리개',
    nameEn: 'Midnight Dragon Norigae',
    grade: 'Epic',
    icon: 'assets/norigae/norigae_midnight_256.webp',
    desc: '자청(紫靑) 실에 용문을 새긴 노리개. 적의 갑옷과 보스의 결계를 꿰뚫는다.',
    short: '방어관통 +12%p · 보스 데미지 +20%p',
    bonus: { pen: 12, boss: 20 },
    effect: 'midnight',
    effectLabel: '파공(破甲) 검기'
  },
  {
    id: 'royal',
    nameKr: '황금 왕실 매듭 노리개',
    nameEn: 'Royal Gold Knot Norigae',
    grade: 'Royal',
    icon: 'assets/norigae/norigae_royal_256.webp',
    desc: '궁중 금사 매듭으로 엮은 왕실 전용 노리개. 모든 능력치를 올리고 검기를 황금빛으로 물들인다.',
    short: '전체 스탯 상승 + 황금 검기 강화',
    bonus: { atk: 30, crit: 3, aura: 30, pen: 4, boss: 6, luck: 8 },
    effect: 'golden',
    effectLabel: '황금 왕실 검기'
  }
];

/* ── 능력치 정의 ──────────────────────────────────────────── */
RA.STATS = [
  { key: 'atk',  label: '공격력',     en: 'ATK',      unit: '',  upPer: 0.14, upFlat: 0 },
  { key: 'crit', label: '치명타',     en: 'CRIT',     unit: '%', upPer: 0,    upFlat: 1.6 },
  { key: 'aura', label: '검기 파워',  en: 'AURA',     unit: '',  upPer: 0.16, upFlat: 0 },
  { key: 'pen',  label: '방어관통',   en: 'PIERCE',   unit: '%', upPer: 0,    upFlat: 0.8 },
  { key: 'boss', label: '보스 데미지', en: 'BOSS',     unit: '%', upPer: 0,    upFlat: 2.0 },
  { key: 'luck', label: '행운',       en: 'LUCK',     unit: '',  upPer: 0,    upFlat: 3 }
];

/* ── 검기 등급 (강화 단계 + 노리개) ───────────────────────── */
RA.TIERS = [
  { min: 0, key: 'azure',   name: '청광', hanja: '靑光',  rgb: [159, 216, 255], dragon: false },
  { min: 3, key: 'gold',    name: '금광', hanja: '金光',  rgb: [255, 206, 107], dragon: false },
  { min: 6, key: 'dragon',  name: '청룡', hanja: '蒼龍劍氣', rgb: [63, 240, 208],  dragon: true },
  { min: 9, key: 'crimson', name: '홍룡', hanja: '紅龍劍氣', rgb: [255, 96, 78],   dragon: true }
];

/* ── 한복 모델 4인 (Modern Hanbok — Royal Fusion Vol.1) ─────── */
RA.CHARACTERS = [
  {
    id: 'seoyeon',
    nameKr: '공주 서연',
    nameEn: 'Princess Seo-yeon',
    grade: 'Royal',
    role: '매력 지원',
    roleEn: 'Charisma support',
    gender: 'f',
    smileCaption: '매혹적인 미소',
    neutralCaption: '우아한 시선',
    determinedCaption: '결의의 눈빛',
    lore: '홍빛 궁의 후계자 — 그녀가 서는 곳에서 동료들은 더 당당해진다.',
    tooltip: '왕실의 기품: 파티의 매력과 사기를 높인다.',
    stats: { hp: 70, atk: 45, def: 55, spd: 70, charm: 92, luck: 75, wisdom: 80 }
  },
  {
    id: 'hana',
    nameKr: '궁녀 하나',
    nameEn: 'Court Lady Hana',
    grade: 'Rare',
    role: '신속 지원',
    roleEn: 'Swift support',
    gender: 'f',
    smileCaption: '매혹적인 미소',
    neutralCaption: '단아한 자태',
    determinedCaption: '결의의 눈빛',
    lore: '궁의 모든 복도와 지름길을 아는 궁녀.',
    tooltip: '빠른 지원가: 높은 이동속도와 행운으로 아이템을 챙긴다.',
    stats: { hp: 65, atk: 50, def: 45, spd: 82, charm: 62, luck: 72, wisdom: 70 }
  },
  {
    id: 'jaehyun',
    nameKr: '왕자 재현',
    nameEn: 'Prince Jae-hyun',
    grade: 'Royal',
    role: '선봉',
    roleEn: 'Vanguard',
    gender: 'm',
    smileCaption: '꽃미남 미소',
    neutralCaption: '흔들림 없는 시선',
    determinedCaption: '결의의 눈빛',
    lore: '용을 수놓은 두루마기와 흔들림 없는 시선 — 전열의 방패.',
    tooltip: '전열 수호자: 높은 체력·공격력·방어력.',
    stats: { hp: 120, atk: 88, def: 82, spd: 65, charm: 78, luck: 60, wisdom: 70 }
  },
  {
    id: 'minjun',
    nameKr: '선비 민준',
    nameEn: 'Scholar Min-jun',
    grade: 'Epic',
    role: '책략가',
    roleEn: 'Strategist',
    gender: 'm',
    smileCaption: '꽃미남 미소',
    neutralCaption: '차분한 시선',
    determinedCaption: '결의의 눈빛',
    lore: '보자기 가방에는 책과 붓, 그리고 아주 좋은 계획이 하나 들어 있다.',
    tooltip: '책략가: 파티 최고의 지혜.',
    stats: { hp: 80, atk: 48, def: 50, spd: 58, charm: 55, luck: 65, wisdom: 94 }
  }
];

RA.CHAR_STATS = [
  { key: 'hp',     label: '체력',     en: 'HP' },
  { key: 'atk',    label: '공격력',   en: 'ATK' },
  { key: 'def',    label: '방어력',   en: 'DEF' },
  { key: 'spd',    label: '이동속도', en: 'SPD' },
  { key: 'charm',  label: '매력',     en: 'CHARM' },
  { key: 'luck',   label: '행운',     en: 'LUCK' },
  { key: 'wisdom', label: '지혜',     en: 'WISDOM' }
];

RA.ITCH_URL = 'https://ivystudio.itch.io/modern-hanbok-royal-fusion-vol-1';
RA.ITCH_FREE_URL = 'https://ivystudio.itch.io/modern-hanbok-royal-fusion-free-sampler';
RA.ITCH_STORE_URL = 'https://ivystudio.itch.io/';

/* ── 계산 로직 ────────────────────────────────────────────── */
RA.round1 = function (v) { return Math.round(v * 10) / 10; };

/** 강화 +N 만 반영한 능력치(노리개 제외) */
RA.statsForLevel = function (sword, level) {
  var out = {};
  RA.STATS.forEach(function (s) {
    var base = sword.base[s.key];
    var up = s.upPer ? Math.round(base * s.upPer * level) : RA.round1(s.upFlat * level);
    out[s.key] = { base: base, up: up, total: RA.round1(base + up) };
  });
  return out;
};

/** 강화 + 노리개 보너스까지 합산한 최종 능력치 */
RA.totalStats = function (sword, level, norigaeId) {
  var lv = RA.statsForLevel(sword, level);
  var nor = RA.NORIGAES.find(function (n) { return n.id === norigaeId; }) || RA.NORIGAES[0];
  var out = {};
  RA.STATS.forEach(function (s) {
    var nb = nor.bonus[s.key] || 0;
    out[s.key] = {
      base: lv[s.key].base,
      up: lv[s.key].up,
      nor: nb,
      total: RA.round1(lv[s.key].total + nb)
    };
  });
  return out;
};

/** 일격 파워 = (공격력 + 검기×1.15) × 치명타 × 방어관통 × 보스 보정 + 행운×1.5 */
RA.slashPower = function (sword, level, norigaeId) {
  var t = RA.totalStats(sword, level, norigaeId);
  var core = t.atk.total + t.aura.total * 1.15;
  var critMul = 1 + (t.crit.total / 100) * 0.55;
  var penMul = 1 + (t.pen.total / 100) * 0.45;
  var bossMul = 1 + (t.boss.total / 100) * 0.30;
  var raw = core * critMul * penMul * bossMul + t.luck.total * 1.5;
  return Math.round(raw);
};

/** 검기 티어: 강화 단계 기준, 황금 왕실 매듭은 황금 검기로 상향 */
RA.tierFor = function (level, norigaeId) {
  var base = RA.TIERS[0];
  RA.TIERS.forEach(function (t) { if (level >= t.min) base = t; });
  if (norigaeId === 'royal') {
    return {
      key: 'gold_dragon', name: '황금 왕실 검기', hanja: '黃金龍劍氣',
      rgb: [255, 215, 106], dragon: true, royal: true, baseTier: base.name
    };
  }
  if (norigaeId === 'midnight' && base.dragon) {
    return {
      key: base.key, name: base.name, hanja: base.hanja, rgb: base.rgb,
      dragon: true, pierce: true, baseTier: base.name
    };
  }
  if (norigaeId === 'jade') {
    return {
      key: base.key, name: base.name, hanja: base.hanja,
      rgb: base.rgb, dragon: base.dragon, jade: true, baseTier: base.name
    };
  }
  if (norigaeId === 'crimson') {
    return {
      key: base.key, name: base.name, hanja: base.hanja,
      rgb: base.rgb, dragon: base.dragon, crimson: true, baseTier: base.name
    };
  }
  return base;
};

RA.fmt = function (n) {
  if (typeof n !== 'number') return n;
  var r = Math.round(n * 10) / 10;
  return (Math.abs(r - Math.round(r)) < 0.05 ? String(Math.round(r)) : r.toFixed(1)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
RA.signed = function (n) {
  if (Math.abs(n) < 0.05) return '0';
  return (n > 0 ? '+' : '−') + RA.fmt(Math.abs(n));
};
