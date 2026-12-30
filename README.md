# Royal Armory — Joseon Royal Swords & Modern Hanbok Showcase

**Live (English-first):** https://k198km-hue.github.io/royal-armory/ · Hanbok: `#hanbok` · Shop shortcut: `#shop`
**EN / KO toggle** in the header — default load is English for global buyers.

An interactive 360° showcase of four Joseon royal swords with scabbard norigae, and four hanbok models
from 「Modern Hanbok — Royal Fusion Vol. 1」 plus the new **Royal Court long-skirt outfits**.

## Two tabs

### Royal Swords — `#swords`
| Grade | Sword | Hanja | Base ATK / AURA |
|---|---|---|---|
| ROYAL | Royal Sain-geom (사인검) | 四寅劍 | 320 / 210 |
| EPIC | General's Hwando (대장군 환도) | 大將軍 環刀 | 240 / 160 |
| RARE | Byeol-ungeom (별운검) | 別雲劍 | 180 / 110 |
| COMMON | Soldier's Gundo (군도) | 軍刀 | 110 / 60 |

- Click a card → **360° 3D turntable** spin, drag the stage to rotate freely.
- **+1 Upgrade / +10 Max / Reset** — upgrade level is stored per sword.
  Each level: ATK +14% · CRIT +1.6%p · AURA +16% · PIERCE +0.8%p · BOSS +2%p · LUCK +3.
- **Scabbard Norigae — 5 slots** (None + 4): the charm visibly hangs beside the guard and stats are
  summed live as Base + Upgrade + Norigae.
- **[Slash]** — 2.9 s canvas blade-aura cinematic scaled to the current stats
  (tiers: Azure Aura → Golden Aura → Azure Dragon → Crimson Dragon; Royal Gold Knot → Royal Gold Dragon).
  `Strike Power = (ATK + AURA×1.15) × (1 + CRIT×0.55%) × (1 + PIERCE×0.45%) × (1 + BOSS×0.30%) + LUCK×1.5`

### Hanbok Models — `#hanbok`
Princess Seo-yeon · Court Lady Hana · Prince Jae-hyun · Scholar Min-jun (768×1152 transparent sprites,
Neutral / Enchanting (Heartthrob) Smile / Fierce).
- Click → 360° spin + close-up zoom + Neutral → Smile transition, petals (female) / gold spark (male).
- **Expression** panel: Neutral / Smile / Fierce.
- **Change Outfit** panel (directly below Expression, above Stats) — try on every hanbok live on stage:
  | Character | Outfits |
  |---|---|
  | Princess Seo-yeon | **Royal Crimson Long Skirt** (new, default) · **Emerald Jade Court Silk** (new) · **Midnight Gold-Leaf Dangui** (new) · Classic Crimson (Vol. 1) |
  | Court Lady Hana | **Blossom Rose Long Skirt** (new) · Classic Court Lady (Vol. 1) |
  | Prince Jae-hyun | **Crimson Dragon Robe** (new) · Classic Dragon Durumagi (Vol. 1) |
  | Scholar Min-jun | **Midnight Scholar Dopo** (new) · Classic Ivory Scholar (Vol. 1) |
  Each outfit swaps with a light-sweep + petal/spark burst and the stage pill announces the outfit name.
- **Royal Items** tray under the stage — the six icon boxes from the Vol. 1 cover
  (**Dang-ui Jacket · Norigae Pendant · Gat Hat · Hwagwan Crown · Hanbok Shoulder Bag · Kkotsin Shoes**)
  plus "Show all 24 icons" for the whole inventory set. Tap an item → the icon spins in 3D,
  an item burst + light sweep plays, the selected model **wears it** (worn chips on the stage, aura colour
  follows the item's rarity) and the **Stats panel adds the item bonus live** (`+N` chip per stat).
  Up to 6 items per character, tap again (or the equipped chip) to take it off, per-character loadout is
  saved in localStorage. Item detail panel shows rarity · slot · lore · tooltip · stat chips.
  Icons: `assets/items/{id}_256.webp` (24 items, from the pack's framed 256 icons); data: `RA.ITEMS` in `js/data.js`.
- **Buy on Gumroad — $7.99** (one-click `?wanted=true`) inside the outfit panel and the item panel, a header
  CTA, and a sticky mobile buy bar → `https://krypton756.gumroad.com/l/modern-hanbok-royal-fusion-vol-1`,
  with an **itch.io — $7.99** link beside each. (Swords tab still links to
  `https://ivystudio.itch.io/joseon-royal-armory-swords-norigae-vol-1`.)

## Long-skirt outfit art (new)
- Generated with the user's `@foxandbear_kr` (FOXandBEAR) motif: floor-length flowing chima,
  gold-leaf embroidery, dignified royal silhouette. 6 new outfits × 3 expressions = 18 sprites.
- Chroma-key matting → clean RGBA 768×1152 masters (`assets/characters/outfits/png/`),
  WebP + 384×576 thumbnails (`assets/characters/outfits/`).
  Expression variants are composited through a feathered face ellipse so silhouettes are pixel-identical.
- Preview contact sheet: `preview/outfits_preview_sheet.png`.

## Brand seal · digital ownership signature
- Kim Nam Jin gold seal (`work/brand-logo/kimnamjin/final/knj_seal_transparent.png`) on the topbar,
  stage watermark (opacity 0.20), page corner (0.06), preview sheets & OG cover (0.22–0.26).
- Every PNG carries PNG tEXt metadata (`Author`, `Copyright`, `Ownership-Hash`) and an invisible
  LSB signature (`KNJRA1` + SHA-256 of pixel content, transparent pixels first).
- `SHA256_MANIFEST.json` — SHA-256 of every showcase file, per-PNG content hash and signature flag.

## QA
`LD_LIBRARY_PATH=/workspace/work/_ssakssak_build/syslibs/root/usr/lib/x86_64-linux-gnu python3 tools/qa_playwright.py`
— 649 checks (desktop 1440×900 + mobile 390×844, EN/KO, swords, norigae, slash, characters, outfits,
24 item slots, buy links, console/404, overflow). Set `RA_BASE=https://k198km-hue.github.io/royal-armory/`
to run the same suite against the live site (`stage/qa_report.json`, `stage/qa_report_live.json`).

## Structure
```
index.html · css/style.css · js/{data,audio,fx,app}.js
assets/swords/png/              4 swords, transparent PNG 768×1536 + 480 webp
assets/norigae/                 4 norigae PNG(512) + 256 webp
assets/characters/              Vol.1 models 4 × 3 expressions webp + PNG masters
assets/characters/outfits/      NEW long-skirt outfits 6 × 3 expressions webp + thumbs + PNG masters
assets/brand/                   knj_seal_256/512.png · webp
assets/og-cover.png             1200×630 English OG/Twitter cover
preview/                        contact sheets
shots/                          Playwright QA screenshots
SHA256_MANIFEST.json            digital ownership manifest
```

## Verification
Playwright real-browser QA — desktop 1440×900 · mobile 390×844:
English-first default · EN/KO toggle · 4 swords/turntable/+10/norigae/stats/slash · 4 models ·
expression switch · outfit switching for all 6 new outfits + Vol.1 classics · 360° spin · zoom ·
purchase links (header, outfit panel, detail, sticky mobile bar) · `#shop` deep link ·
0 console errors · 0 broken images · 0 mobile horizontal overflow → **369/369 PASS**
(`stage/qa_report.json`, live: `stage/qa_report_live.json`).

---
© 2026 Kim Nam Jin (김남진) · Ivy Studio. AI-assisted original artwork.
itch.io: https://ivystudio.itch.io/ · Hanbok Vol.1: https://ivystudio.itch.io/modern-hanbok-royal-fusion-vol-1
· Swords Vol.1: https://ivystudio.itch.io/joseon-royal-armory-swords-norigae-vol-1
