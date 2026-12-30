/* Royal Armory — showcase data (swords, norigae, characters, outfits) */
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
    titleEn: "KING'S BLADE · 王劍",
    grade: 'Royal',
    img: 'assets/swords/png/sain_geom.png',
    imgWebp: 'assets/swords/png/sain_geom_480.webp',
    lore: '인(寅)의 해·달·일·시에 벼려낸 왕실의 사인검. 칼날에 북두칠성과 금룡이 깃들어, 어둠을 베면 별빛이 길을 밝힌다.',
    loreEn: 'Forged in the hour, day, month and year of the tiger — the Big Dipper and a golden dragon are inlaid along the blade, and starlight lights the way when it cuts through darkness.',
    base: { atk: 320, crit: 28, aura: 210, pen: 12, boss: 25, luck: 40 }
  },
  {
    id: 'hwando',
    nameKr: '대장군 환도',
    nameHanja: '大將軍 環刀',
    nameEn: "General's Hwando",
    title: '장군검 · 將軍劍',
    titleEn: "GENERAL'S BLADE · 將軍劍",
    grade: 'Epic',
    img: 'assets/swords/png/hwando.png',
    imgWebp: 'assets/swords/png/hwando_480.webp',
    lore: '전장의 호랑이를 새긴 호랑이 고리의 환도. 한 번 휘두르면 천 군의 사기가 오른다.',
    loreEn: 'A curved general’s saber with a tiger-head guard and a jade ring pommel — one sweep raises the morale of a thousand soldiers.',
    base: { atk: 240, crit: 18, aura: 160, pen: 10, boss: 18, luck: 30 }
  },
  {
    id: 'byeol_ungeom',
    nameKr: '별운검',
    nameHanja: '別雲劍',
    nameEn: 'Byeol-ungeom',
    title: '어사·호위검 · 別雲劍',
    titleEn: "ROYAL GUARD'S BLADE · 別雲劍",
    grade: 'Rare',
    img: 'assets/swords/png/byeol_ungeom.png',
    imgWebp: 'assets/swords/png/byeol_ungeom_480.webp',
    lore: '임금의 곁을 지키는 별운청의 검. 구름과 별자리를 금으로 새겨, 그림자처럼 빠르고 정확하다.',
    loreEn: 'The sword of the royal bodyguard Byeol-uncheong — cloud scrolls and a star cluster inlaid in gold, swift and exact as a shadow.',
    base: { atk: 180, crit: 14, aura: 110, pen: 8, boss: 12, luck: 24 }
  },
  {
    id: 'gundo',
    nameKr: '군도',
    nameHanja: '軍刀',
    nameEn: "Soldier's Gundo",
    title: '군사검 · 軍刀',
    titleEn: "SOLDIER'S BLADE · 軍刀",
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
    tileKr: '없음',
    tileEn: 'None',
    grade: null,
    icon: null,
    desc: '검집에 노리개를 달지 않습니다.',
    descEn: 'No ornament attached to the scabbard.',
    short: '노리개 없음',
    shortEn: '',
    bonus: {},
    effect: null
  },
  {
    id: 'jade',
    nameKr: '비취 옥 노리개',
    nameEn: 'Imperial Jade Norigae',
    tileKr: '비취 옥',
    tileEn: 'Imperial Jade',
    grade: 'Rare',
    icon: 'assets/norigae/norigae_jade_256.webp',
    desc: '청옥(靑玉)을 단 비취빛 노리개. 행운과 치명타, 검기에 스며든다.',
    descEn: 'A jade-green knot set with blue jade — luck and critical strike seep into the blade aura.',
    short: '행운 +12 · 치명타 +5%p · 검기 +8',
    shortEn: 'LUCK +12 · CRIT +5%p · AURA +8',
    bonus: { luck: 12, crit: 5, aura: 8 },
    effect: 'jade',
    effectLabel: '비취빛 검기'
  },
  {
    id: 'crimson',
    nameKr: '홍금 대삼작 노리개',
    nameEn: 'Crimson Gold Norigae',
    tileKr: '홍금 대삼작',
    tileEn: 'Crimson Gold',
    grade: 'Epic',
    icon: 'assets/norigae/norigae_crimson_256.webp',
    desc: '홍색 비단 매듭과 금실이 흐르는 대삼작 노리개. 공격과 검기를 끌어올린다.',
    descEn: 'A crimson silk knot with flowing gold threads — lifts attack and blade aura.',
    short: '공격력 +45 · 검기 +40',
    shortEn: 'ATK +45 · AURA +40',
    bonus: { atk: 45, aura: 40 },
    effect: 'crimson',
    effectLabel: '홍금 검기'
  },
  {
    id: 'midnight',
    nameKr: '미드나이트 용문 노리개',
    nameEn: 'Midnight Dragon Norigae',
    tileKr: '미드나이트 용문',
    tileEn: 'Midnight Dragon',
    grade: 'Epic',
    icon: 'assets/norigae/norigae_midnight_256.webp',
    desc: '자청(紫靑) 실에 용문을 새긴 노리개. 적의 갑옷과 보스의 결계를 꿰뚫는다.',
    descEn: 'Dragon-scroll woven in midnight-blue thread — pierces enemy armor and boss wards.',
    short: '방어관통 +12%p · 보스 데미지 +20%p',
    shortEn: 'PIERCE +12%p · BOSS DMG +20%p',
    bonus: { pen: 12, boss: 20 },
    effect: 'midnight',
    effectLabel: '파공(破甲) 검기'
  },
  {
    id: 'royal',
    nameKr: '황금 왕실 매듭 노리개',
    nameEn: 'Royal Gold Knot Norigae',
    tileKr: '황금 왕실 매듭',
    tileEn: 'Royal Gold Knot',
    grade: 'Royal',
    icon: 'assets/norigae/norigae_royal_256.webp',
    desc: '궁중 금사 매듭으로 엮은 왕실 전용 노리개. 모든 능력치를 올리고 검기를 황금빛으로 물들인다.',
    descEn: 'A royal knot woven from palace gold thread — raises every stat and turns the blade aura to gold.',
    short: '전체 스탯 상승 + 황금 검기 강화',
    shortEn: 'ALL STATS UP + GOLDEN BLADE AURA',
    bonus: { atk: 30, crit: 3, aura: 30, pen: 4, boss: 6, luck: 8 },
    effect: 'golden',
    effectLabel: '황금 왕실 검기'
  }
];

/* ── 능력치 정의 ──────────────────────────────────────────── */
RA.STATS = [
  { key: 'atk',  label: '공격력',     labelEn: 'Attack',        en: 'ATK',    unit: '',  upPer: 0.14, upFlat: 0 },
  { key: 'crit', label: '치명타',     labelEn: 'Critical',      en: 'CRIT',   unit: '%', upPer: 0,    upFlat: 1.6 },
  { key: 'aura', label: '검기 파워',  labelEn: 'Blade Aura',    en: 'AURA',   unit: '',  upPer: 0.16, upFlat: 0 },
  { key: 'pen',  label: '방어관통',   labelEn: 'Armor Pierce',  en: 'PIERCE', unit: '%', upPer: 0,    upFlat: 0.8 },
  { key: 'boss', label: '보스 데미지', labelEn: 'Boss Damage',   en: 'BOSS',   unit: '%', upPer: 0,    upFlat: 2.0 },
  { key: 'luck', label: '행운',       labelEn: 'Luck',          en: 'LUCK',   unit: '',  upPer: 0,    upFlat: 3 }
];

/* ── 검기 등급 (강화 단계 + 노리개) ───────────────────────── */
RA.TIERS = [
  { min: 0, key: 'azure',   name: '청광', hanja: '靑光',  nameEn: 'Azure Aura',       rgb: [159, 216, 255], dragon: false },
  { min: 3, key: 'gold',    name: '금광', hanja: '金光',  nameEn: 'Golden Aura',      rgb: [255, 206, 107], dragon: false },
  { min: 6, key: 'dragon',  name: '청룡', hanja: '蒼龍劍氣', nameEn: 'Azure Dragon',   rgb: [63, 240, 208],  dragon: true },
  { min: 9, key: 'crimson', name: '홍룡', hanja: '紅龍劍氣', nameEn: 'Crimson Dragon', rgb: [255, 96, 78],   dragon: true }
];

/* ── 한복 모델 4인 (Modern Hanbok — Royal Fusion Vol.1) ─────── */
RA.CHARACTERS = [
  {
    id: 'seoyeon',
    nameKr: '공주 서연',
    nameEn: 'Princess Seo-yeon',
    grade: 'Royal',
    role: '매력 지원',
    roleEn: 'Charisma Support',
    gender: 'f',
    smileCaption: '매혹적인 미소',
    smileCaptionEn: 'Enchanting Smile',
    neutralCaption: '우아한 시선',
    neutralCaptionEn: 'Regal Gaze',
    determinedCaption: '결의의 눈빛',
    determinedCaptionEn: 'Fierce Resolve',
    lore: '홍빛 궁의 후계자 — 그녀가 서는 곳에서 동료들은 더 당당해진다.',
    loreEn: 'Heir to the Crimson Court — wherever she stands, her allies stand taller.',
    tooltip: '왕실의 기품: 파티의 매력과 사기를 높인다.',
    stats: { hp: 70, atk: 45, def: 55, spd: 70, charm: 92, luck: 75, wisdom: 80 }
  },
  {
    id: 'hana',
    nameKr: '궁녀 하나',
    nameEn: 'Court Lady Hana',
    grade: 'Rare',
    role: '신속 지원',
    roleEn: 'Swift Support',
    gender: 'f',
    smileCaption: '매혹적인 미소',
    smileCaptionEn: 'Enchanting Smile',
    neutralCaption: '단아한 자태',
    neutralCaptionEn: 'Graceful Poise',
    determinedCaption: '결의의 눈빛',
    determinedCaptionEn: 'Fierce Resolve',
    lore: '궁의 모든 복도와 지름길을 아는 궁녀.',
    loreEn: 'A court lady who knows every corridor and shortcut of the palace.',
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
    smileCaptionEn: 'Heartthrob Smile',
    neutralCaption: '흔들림 없는 시선',
    neutralCaptionEn: 'Steady Gaze',
    determinedCaption: '결의의 눈빛',
    determinedCaptionEn: 'Fierce Resolve',
    lore: '용을 수놓은 두루마기와 흔들림 없는 시선 — 전열의 방패.',
    loreEn: 'A dragon-embroidered durumagi and an unwavering gaze — the shield of the front line.',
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
    smileCaptionEn: 'Heartthrob Smile',
    neutralCaption: '차분한 시선',
    neutralCaptionEn: 'Calm Gaze',
    determinedCaption: '결의의 눈빛',
    determinedCaptionEn: 'Fierce Resolve',
    lore: '보자기 가방에는 책과 붓, 그리고 아주 좋은 계획이 하나 들어 있다.',
    loreEn: 'His cloth satchel holds books, a brush, and one very good plan.',
    tooltip: '책략가: 파티 최고의 지혜.',
    stats: { hp: 80, atk: 48, def: 50, spd: 58, charm: 55, luck: 65, wisdom: 94 }
  }
];

RA.CHAR_STATS = [
  { key: 'hp',     label: '체력',     labelEn: 'Health',  en: 'HP' },
  { key: 'atk',    label: '공격력',   labelEn: 'Attack',  en: 'ATK' },
  { key: 'def',    label: '방어력',   labelEn: 'Defense', en: 'DEF' },
  { key: 'spd',    label: '이동속도', labelEn: 'Speed',   en: 'SPD' },
  { key: 'charm',  label: '매력',     labelEn: 'Charm',   en: 'CHARM' },
  { key: 'luck',   label: '행운',     labelEn: 'Luck',    en: 'LUCK' },
  { key: 'wisdom', label: '지혜',     labelEn: 'Wisdom',  en: 'WISDOM' }
];

/* ── 한복 의상(갈아입기) — 캐릭터별 의상 목록 ─────────────────
   id 'vol1' 은 기존 Vol.1 에셋(assets/characters/{char}_{expr}.webp)을 그대로 쓰고,
   나머지 신규 의상은 assets/characters/outfits/{char}_{outfit}_{expr}.webp 를 쓴다. */
RA.OUTFITS = {
  seoyeon: [
    {
      id: 'royallong',
      nameEn: 'Royal Crimson Long Skirt',
      nameKr: '로열 크림슨 롱 스커트',
      grade: 'Royal',
      isNew: true,
      aura: [255, 150, 165],
      descEn: 'Upgraded court hanbok — floor-length crimson silk with gold-leaf phoenix and peony embroidery. Dignified, regal, unmistakably royal.',
      descKr: '금박 봉황·모란 자수가 흐르는 발끝까지 긴 크림슨 궁중 치마 — 품위 있고 화려한 왕실 한복.'
    },
    {
      id: 'jade',
      nameEn: 'Emerald Jade Court Silk',
      nameKr: '에메랄드 제이드 궁중 실크',
      grade: 'Royal',
      isNew: true,
      aura: [130, 232, 190],
      descEn: 'Deep jade-green floor-length silk with lotus gold-leaf bands, ivory royal jeogori and a jade-trimmed dangui.',
      descKr: '연꽃 금박 띠가 흐르는 짙은 제이드빛 긴 치마와 아이보리 저고리, 옥 장식 당의.'
    },
    {
      id: 'midnight',
      nameEn: 'Midnight Gold-Leaf Dangui',
      nameKr: '미드나이트 금박 당의',
      grade: 'Royal',
      isNew: true,
      aura: [160, 168, 255],
      descEn: 'Midnight-indigo long skirt sprinkled with gold stars, paired with a navy dangui embroidered in gold leaf.',
      descKr: '금별이 흩뿌려진 미드나잇 인디고 긴 치마와 금박 자수 남색 당의.'
    },
    {
      id: 'vol1',
      nameEn: 'Classic Crimson (Vol. 1)',
      nameKr: '클래식 크림슨 (Vol. 1)',
      grade: 'Royal',
      isNew: false,
      aura: [255, 170, 196],
      descEn: 'The original Vol. 1 royal hanbok — cream jeogori and crimson gold-embroidered skirt.',
      descKr: 'Vol.1 오리지널 왕실 한복 — 크림 저고리와 크림슨 금박 치마.'
    }
  ],
  hana: [
    {
      id: 'blossom',
      nameEn: 'Blossom Rose Long Skirt',
      nameKr: '블로섬 로즈 롱 스커트',
      grade: 'Rare',
      isNew: true,
      aura: [255, 176, 206],
      descEn: 'Rose-pink floor-length silk with gold-leaf peony and butterfly bands, ivory jeogori and a coral tie.',
      descKr: '금박 모란·나비 띠가 흐르는 로즈빛 긴 치마와 아이보리 저고리.'
    },
    {
      id: 'vol1',
      nameEn: 'Classic Court Lady (Vol. 1)',
      nameKr: '클래식 궁녀 (Vol. 1)',
      grade: 'Rare',
      isNew: false,
      aura: [150, 210, 255],
      descEn: 'The original Vol. 1 court-lady hanbok — emerald jeogori and royal-blue gold-embroidered skirt.',
      descKr: 'Vol.1 오리지널 궁녀 한복 — 에메랄드 저고리와 로열블루 금박 치마.'
    }
  ],
  jaehyun: [
    {
      id: 'crimson',
      nameEn: 'Crimson Dragon Robe',
      nameKr: '크림슨 드래곤 로브',
      grade: 'Royal',
      isNew: true,
      aura: [255, 190, 130],
      descEn: 'A floor-length crimson royal dopo with a gold-leaf dragon roundel, wide sleeves and antique gold trim.',
      descKr: '금박 용 흉배와 넓은 소매, 앤틱 골드 장식의 크림슨 궁중 로브.'
    },
    {
      id: 'vol1',
      nameEn: 'Classic Dragon Durumagi (Vol. 1)',
      nameKr: '클래식 용 두루마기 (Vol. 1)',
      grade: 'Royal',
      isNew: false,
      aura: [243, 217, 138],
      descEn: 'The original Vol. 1 prince’s durumagi — royal navy with gold dragon embroidery and black gat.',
      descKr: 'Vol.1 오리지널 왕자 두루마기 — 골드 용 자수의 로열 네이비 두루마기와 갓.'
    }
  ],
  minjun: [
    {
      id: 'midnight',
      nameEn: 'Midnight Scholar Dopo',
      nameKr: '미드나이트 선비 도포',
      grade: 'Epic',
      isNew: true,
      aura: [190, 186, 255],
      descEn: 'A midnight-indigo floor-length scholar robe with gold cloud embroidery, ivory collar and black yugwan.',
      descKr: '금박 구름 자수와 아이보리 깃의 미드나잇 인디고 선비 도포.'
    },
    {
      id: 'vol1',
      nameEn: 'Classic Ivory Scholar (Vol. 1)',
      nameKr: '클래식 아이보리 선비 (Vol. 1)',
      grade: 'Epic',
      isNew: false,
      aura: [243, 217, 138],
      descEn: 'The original Vol. 1 scholar outfit — ivory jeogori with gold trim and indigo trousers.',
      descKr: 'Vol.1 오리지널 선비 복식 — 금장 아이보리 저고리와 인디고 바지.'
    }
  ]
};

RA.DEFAULT_OUTFIT = { seoyeon: 'royallong', hana: 'vol1', jaehyun: 'vol1', minjun: 'vol1' };

RA.ITCH_URL = 'https://ivystudio.itch.io/modern-hanbok-royal-fusion-vol-1';
RA.GUMROAD_URL = 'https://krypton756.gumroad.com/l/modern-hanbok-royal-fusion-vol-1';
RA.GUMROAD_BUY_URL = 'https://krypton756.gumroad.com/l/modern-hanbok-royal-fusion-vol-1?wanted=true';
RA.ITCH_FREE_URL = 'https://ivystudio.itch.io/modern-hanbok-royal-fusion-free-sampler';
RA.ITCH_STORE_URL = 'https://ivystudio.itch.io/';
RA.SWORDS_ITCH_URL = 'https://ivystudio.itch.io/joseon-royal-armory-swords-norigae-vol-1';
RA.SWORDS_FREE_URL = 'https://ivystudio.itch.io/joseon-royal-armory-free-sampler';
RA.PRICE = '$7.99';


/* ── Modern Hanbok Vol.1 — 24 inventory / UI item icons (+stats preset) ── */
RA.HERO_ITEMS = ['dang_ui', 'norigae', 'gat', 'hwagwan', 'hanbok_bag', 'kkotsin'];
RA.ITEM_SLOTS = {"top": "Top", "bottom": "Bottom", "outerwear": "Outerwear", "headwear": "Headwear", "footwear": "Footwear", "sash": "Sash", "charm": "Charm", "hairpin": "Hairpin", "ribbon": "Ribbon", "handheld": "Handheld", "gadget": "Gadget", "ring": "Ring", "bag": "Bag", "earring": "Earring"};  // slot key -> EN label (KR in I18N)
RA.ITEMS = [
  {
    id: "dang_ui", nameEn: "Dang-ui Jacket", nameKr: "당의", slot: "top", rarity: "Royal",
    stats: { hp: 15, atk: 0, def: 4, spd: 0, charm: 8, luck: 0, wisdom: 5 },
    loreEn: "An ivory court jacket whose gold phoenix medallion is said to warm any room it enters.", loreKr: "금박 봉황 흉배가 달린 아이보리빛 궁중 저고리. 그 옷이 머문 방은 언제나 따뜻해진다고 한다.",
    tooltipEn: "Royal attire of the crimson court. Wearing it steadies the mind and turns heads.", tooltipKr: "크림슨 궁의 왕실 예복. 입으면 마음이 안정되고 시선을 사로잡는다.",
    icon: "assets/items/dang_ui_256.webp"
  },
  {
    id: "jeogori", nameEn: "Jeogori", nameKr: "저고리", slot: "top", rarity: "Common",
    stats: { hp: 5, atk: 0, def: 0, spd: 2, charm: 3, luck: 0, wisdom: 0 },
    loreEn: "The everyday upper garment of the modern hanbok — light, neat and quietly elegant.", loreKr: "현대 한복의 일상 윗옷 — 가볍고 단정하며 은근히 우아하다.",
    tooltipEn: "A clean, comfortable jacket. Small charm and stamina bonus for any outing.", tooltipKr: "깔끔하고 편안한 저고리. 어디에 나가도 작은 매력과 활력 보너스.",
    icon: "assets/items/jeogori_256.webp"
  },
  {
    id: "chima", nameEn: "Chima Skirt", nameKr: "치마", slot: "bottom", rarity: "Rare",
    stats: { hp: 0, atk: 0, def: 4, spd: 1, charm: 4, luck: 0, wisdom: 0 },
    loreEn: "A pleated crimson skirt with a peony-embroidered hem that sways like a palace bell.", loreKr: "모란 자수가 놓인 밑단이 궁궐 종소리처럼 흔들리는 주름 크림슨 치마.",
    tooltipEn: "High-waisted royal-fusion skirt. Balanced protection and presence.", tooltipKr: "높은 허리의 로열 퓨전 치마. 방어와 존재감이 균형 잡혀 있다.",
    icon: "assets/items/chima_256.webp"
  },
  {
    id: "baji", nameEn: "Baji Trousers", nameKr: "바지", slot: "bottom", rarity: "Common",
    stats: { hp: 8, atk: 1, def: 0, spd: 3, charm: 0, luck: 0, wisdom: 0 },
    loreEn: "Deep-navy silk trousers tied with a gold drawstring — made for walking, running, and leaping.", loreKr: "금색 허리끈으로 묶은 짙은 남색 비단 바지 — 걷고 달리고 뛰기에 알맞다.",
    tooltipEn: "Practical trousers. Light movement bonus with a little extra endurance.", tooltipKr: "실용적인 바지. 가벼운 이동 보너스와 약간의 지구력.",
    icon: "assets/items/baji_256.webp"
  },
  {
    id: "durumagi", nameEn: "Durumagi Coat", nameKr: "두루마기", slot: "outerwear", rarity: "Epic",
    stats: { hp: 20, atk: 3, def: 7, spd: 0, charm: 0, luck: 0, wisdom: 4 },
    loreEn: "A midnight-blue overcoat stitched with a coiling gold dragon — noble, formal and quietly dangerous.", loreKr: "금빛 용이 감겨 오르는 자수를 놓은 미드나잇 블루 겉옷 — 고귀하고 격식 있으며 은근히 위험하다.",
    tooltipEn: "Heavy royal coat. Strong defence and a measure of wisdom and attack.", tooltipKr: "묵직한 왕실 겉옷. 강한 방어와 함께 지혜와 공격력이 오른다.",
    icon: "assets/items/durumagi_256.webp"
  },
  {
    id: "wonsam", nameEn: "Wonsam Robe", nameKr: "원삼", slot: "outerwear", rarity: "Royal",
    stats: { hp: 25, atk: 0, def: 9, spd: 0, charm: 7, luck: 0, wisdom: 4 },
    loreEn: "The ceremonial robe of queens: crimson silk, phoenix embroidery and striped sleeves of many colours.", loreKr: "왕비의 예복: 크림슨 비단, 봉황 자수, 오색 띠 소매.",
    tooltipEn: "Ceremonial royal robe. The highest defensive and charisma bonus in the pack.", tooltipKr: "궁중 예복. 팩에서 가장 높은 방어와 매력 보너스.",
    icon: "assets/items/wonsam_256.webp"
  },
  {
    id: "jokduri", nameEn: "Jokduri Crown", nameKr: "족두리", slot: "headwear", rarity: "Epic",
    stats: { hp: 0, atk: 0, def: 0, spd: 0, charm: 6, luck: 3, wisdom: 3 },
    loreEn: "A bridal crown glittering with pearls and jade — every jewel a promise kept.", loreKr: "진주와 옥으로 반짝이는 혼례 관 — 모든 보석이 지켜진 약속이다.",
    tooltipEn: "Ornate royal headdress. Raises charm and a touch of luck and wisdom.", tooltipKr: "신부의 족두리. 매력과 행운, 지혜가 고르게 오른다.",
    icon: "assets/items/jokduri_256.webp"
  },
  {
    id: "hwagwan", nameEn: "Hwagwan Crown", nameKr: "화관", slot: "headwear", rarity: "Rare",
    stats: { hp: 0, atk: 0, def: 0, spd: 0, charm: 5, luck: 2, wisdom: 0 },
    loreEn: "A crown of silk flowers that blooms even in lamplight.", loreKr: "등불 아래서도 피어나는 비단 꽃관.",
    tooltipEn: "Floral court crown. A simple, cheerful boost to charm and luck.", tooltipKr: "비단 꽃으로 장식한 화관. 매력과 행운을 올려준다.",
    icon: "assets/items/hwagwan_256.webp"
  },
  {
    id: "gat", nameEn: "Gat Hat", nameKr: "갓", slot: "headwear", rarity: "Epic",
    stats: { hp: 0, atk: 0, def: 2, spd: 0, charm: 3, luck: 0, wisdom: 5 },
    loreEn: "Black horsetail gauze and a string of jade beads — the mark of a gentleman scholar.", loreKr: "말총 베와 옥 구슬 갓끈 — 선비의 품격.",
    tooltipEn: "Traditional noble hat. The classic choice for wisdom-focused builds.", tooltipKr: "흑립 갓. 방어와 지혜, 약간의 매력을 더한다.",
    icon: "assets/items/gat_256.webp"
  },
  {
    id: "kkotsin", nameEn: "Kkotsin Shoes", nameKr: "꽃신", slot: "footwear", rarity: "Rare",
    stats: { hp: 0, atk: 0, def: 0, spd: 4, charm: 3, luck: 1, wisdom: 0 },
    loreEn: "Embroidered flower shoes that seem to leave petals where they step.", loreKr: "발걸음마다 꽃잎이 떨어질 듯한 자수 꽃신.",
    tooltipEn: "Embroidered silk shoes. Light, fast, and charming.", tooltipKr: "자수 꽃신. 이동속도와 매력, 행운이 오른다.",
    icon: "assets/items/kkotsin_256.webp"
  },
  {
    id: "beoseon", nameEn: "Beoseon Socks", nameKr: "버선", slot: "footwear", rarity: "Common",
    stats: { hp: 4, atk: 0, def: 0, spd: 1, charm: 0, luck: 1, wisdom: 0 },
    loreEn: "Soft ivory socks with a gold ankle band — a small comfort in a long day.", loreKr: "금빛 발목 띠를 두른 부드러운 아이보리 버선 — 긴 하루의 작은 위안.",
    tooltipEn: "Traditional socks. Minor endurance and luck bonus.", tooltipKr: "버선. 체력과 이동속도, 행운이 조금 오른다.",
    icon: "assets/items/beoseon_256.webp"
  },
  {
    id: "sejodae", nameEn: "Sejodae Sash", nameKr: "세조대", slot: "sash", rarity: "Rare",
    stats: { hp: 0, atk: 2, def: 2, spd: 0, charm: 3, luck: 0, wisdom: 0 },
    loreEn: "A crimson sash with a gold medallion buckle that cinches both waist and resolve.", loreKr: "금빛 원형 장식 버클의 크림슨 허리띠 — 허리와 결의를 함께 조인다.",
    tooltipEn: "Royal belt. A little attack, defence and charm for any adventurer.", tooltipKr: "세조대. 공격력과 방어력, 매력을 올린다.",
    icon: "assets/items/sejodae_256.webp"
  },
  {
    id: "norigae", nameEn: "Norigae Pendant", nameKr: "노리개", slot: "charm", rarity: "Epic",
    stats: { hp: 0, atk: 0, def: 0, spd: 0, charm: 7, luck: 5, wisdom: 2 },
    loreEn: "A knot of gold filigree, jade and silk tassels — a wish tied neatly at the waist.", loreKr: "금실 세공 매듭, 옥, 비단 술 — 허리춤에 단정히 묶어 둔 소원.",
    tooltipEn: "Jeweled waist pendant. Strong charm and luck bonus.", tooltipKr: "노리개. 매력과 행운, 지혜가 오른다.",
    icon: "assets/items/norigae_256.webp"
  },
  {
    id: "binyeo", nameEn: "Binyeo Hairpin", nameKr: "비녀", slot: "hairpin", rarity: "Rare",
    stats: { hp: 0, atk: 0, def: 0, spd: 0, charm: 3, luck: 0, wisdom: 4 },
    loreEn: "A golden dragon-headed hairpin whose eyes are set with jade.", loreKr: "옥으로 눈을 박은 금빛 용머리 비녀.",
    tooltipEn: "Hairpin. Sharpens wisdom with a note of charm.", tooltipKr: "용머리 비녀. 매력과 지혜를 올려준다.",
    icon: "assets/items/binyeo_256.webp"
  },
  {
    id: "cheopji", nameEn: "Cheopji Tiara Pin", nameKr: "첩지", slot: "hairpin", rarity: "Epic",
    stats: { hp: 0, atk: 0, def: 0, spd: 0, charm: 5, luck: 2, wisdom: 4 },
    loreEn: "A gold flower tiara with fine bead chains that chime softly in the wind.", loreKr: "바람에 가만히 소리 내는 고운 구슬 사슬의 금빛 꽃 첩지.",
    tooltipEn: "Court tiara pin. Balanced charm and wisdom with a little luck.", tooltipKr: "첩지. 매력과 행운, 지혜가 오른다.",
    icon: "assets/items/cheopji_256.webp"
  },
  {
    id: "dwikkoji", nameEn: "Dwikkoji Hairpin", nameKr: "뒤꽂이", slot: "hairpin", rarity: "Common",
    stats: { hp: 0, atk: 0, def: 0, spd: 0, charm: 3, luck: 0, wisdom: 1 },
    loreEn: "A small peacock-feather pin with a jade drop — modest, but never plain.", loreKr: "옥 방울이 달린 작은 공작 깃 비녀 — 수수하지만 결코 평범하지 않다.",
    tooltipEn: "Small ornament pin. Light charm and wisdom bonus.", tooltipKr: "뒤꽂이. 매력과 지혜가 조금 오른다.",
    icon: "assets/items/dwikkoji_256.webp"
  },
  {
    id: "daenggi", nameEn: "Daenggi Ribbon", nameKr: "댕기", slot: "ribbon", rarity: "Common",
    stats: { hp: 0, atk: 0, def: 0, spd: 2, charm: 2, luck: 0, wisdom: 0 },
    loreEn: "A crimson ribbon embroidered in gold that trails behind every step.", loreKr: "걸음마다 뒤를 따라 흐르는 금사 자수 크림슨 댕기.",
    tooltipEn: "Silk hair ribbon. A small charm and movement bonus.", tooltipKr: "댕기. 이동속도와 매력이 조금 오른다.",
    icon: "assets/items/daenggi_256.webp"
  },
  {
    id: "fan", nameEn: "Folding Fan", nameKr: "부채", slot: "handheld", rarity: "Rare",
    stats: { hp: 0, atk: 0, def: 0, spd: 0, charm: 2, luck: 1, wisdom: 4 },
    loreEn: "An open fan painted with cherry blossoms and bound in gold ribs.", loreKr: "벚꽃이 그려지고 금빛 살대로 엮은 펼침 부채.",
    tooltipEn: "Hand fan. A scholar's favourite — boosts wisdom.", tooltipKr: "접부채. 매력과 행운, 지혜가 오른다.",
    icon: "assets/items/fan_256.webp"
  },
  {
    id: "lucky_pouch", nameEn: "Lucky Pouch", nameKr: "복주머니", slot: "charm", rarity: "Rare",
    stats: { hp: 5, atk: 0, def: 0, spd: 0, charm: 0, luck: 5, wisdom: 0 },
    loreEn: "A red silk pouch with a gold coin medallion — fortune likes to be carried close.", loreKr: "금빛 동전 문양의 붉은 비단 주머니 — 복은 가까이 지닐 때 좋아한다.",
    tooltipEn: "Fortune pouch. The simplest way to raise luck.", tooltipKr: "복주머니. 체력과 행운을 올려준다.",
    icon: "assets/items/lucky_pouch_256.webp"
  },
  {
    id: "bojagi", nameEn: "Bojagi Cloth", nameKr: "보자기", slot: "gadget", rarity: "Common",
    stats: { hp: 3, atk: 0, def: 1, spd: 0, charm: 0, luck: 2, wisdom: 0 },
    loreEn: "A patchwork silk wrapping cloth tied with a ribbon — everything fits inside.", loreKr: "리본으로 묶은 조각보 보자기 — 무엇이든 다 들어간다.",
    tooltipEn: "Wrapping cloth. A small, dependable all-round bonus.", tooltipKr: "보자기. 체력과 방어, 행운이 조금 오른다.",
    icon: "assets/items/bojagi_256.webp"
  },
  {
    id: "jade_ring", nameEn: "Jade Ring", nameKr: "옥가락지", slot: "ring", rarity: "Epic",
    stats: { hp: 0, atk: 0, def: 1, spd: 0, charm: 0, luck: 4, wisdom: 5 },
    loreEn: "A polished jade band resting on crimson satin — cool to the touch, clear in the mind.", loreKr: "크림슨 새틴 위에 놓인 매끈한 옥 반지 — 차갑게 만져지고 마음은 맑아진다.",
    tooltipEn: "Jade ring. A wisdom- and luck-focused ring.", tooltipKr: "옥가락지. 방어·행운·지혜가 오른다.",
    icon: "assets/items/jade_ring_256.webp"
  },
  {
    id: "hanbok_bag", nameEn: "Hanbok Shoulder Bag", nameKr: "한복 숄더백", slot: "bag", rarity: "Rare",
    stats: { hp: 0, atk: 0, def: 0, spd: 2, charm: 2, luck: 3, wisdom: 0 },
    loreEn: "A midnight-navy silk bag with gold peony embroidery and a tiny norigae charm.", loreKr: "금박 모란 자수와 작은 노리개 참이 달린 미드나잇 네이비 비단 가방.",
    tooltipEn: "Modern-fusion bag. Handy, stylish and slightly lucky.", tooltipKr: "한복 숄더백. 이동속도와 매력, 행운이 오른다.",
    icon: "assets/items/hanbok_bag_256.webp"
  },
  {
    id: "tassel_earrings", nameEn: "Tassel Earrings", nameKr: "술 귀걸이", slot: "earring", rarity: "Common",
    stats: { hp: 0, atk: 0, def: 0, spd: 1, charm: 4, luck: 0, wisdom: 0 },
    loreEn: "Gold hooks, jade beads and crimson tassels that dance when you move.", loreKr: "금 고리에 옥 구슬, 크림슨 술 — 움직일 때마다 춤춘다.",
    tooltipEn: "Tassel earrings. A neat charm boost.", tooltipKr: "술 귀걸이. 이동속도와 매력이 조금 오른다.",
    icon: "assets/items/tassel_earrings_256.webp"
  },
  {
    id: "orchid_hair_ornament", nameEn: "Orchid Hair Ornament", nameKr: "난초 머리장식", slot: "hairpin", rarity: "Epic",
    stats: { hp: 0, atk: 0, def: 0, spd: 0, charm: 4, luck: 2, wisdom: 5 },
    loreEn: "A blue silk orchid pinned with pearls — rare as a bloom in winter.", loreKr: "진주로 고정한 푸른 비단 난초 — 겨울에 핀 꽃처럼 드물다.",
    tooltipEn: "Orchid hair ornament. High wisdom and charm for scholars.", tooltipKr: "난초 머리장식. 매력·행운·지혜가 오른다.",
    icon: "assets/items/orchid_hair_ornament_256.webp"
  }
];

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
      key: 'gold_dragon', name: '황금 왕실 검기', nameEn: 'Royal Gold Dragon', hanja: '黃金龍劍氣',
      rgb: [255, 215, 106], dragon: true, royal: true, baseTier: base.name
    };
  }
  if (norigaeId === 'midnight' && base.dragon) {
    return {
      key: base.key, name: base.name, nameEn: base.nameEn, hanja: base.hanja, rgb: base.rgb,
      dragon: true, pierce: true, baseTier: base.name
    };
  }
  if (norigaeId === 'jade') {
    return {
      key: base.key, name: base.name, nameEn: base.nameEn, hanja: base.hanja,
      rgb: base.rgb, dragon: base.dragon, jade: true, baseTier: base.name
    };
  }
  if (norigaeId === 'crimson') {
    return {
      key: base.key, name: base.name, nameEn: base.nameEn, hanja: base.hanja,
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
