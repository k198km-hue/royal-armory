# Royal Armory — 조선의 名劍 · 한복 인터랙티브 쇼케이스

**Live:** https://k198km-hue.github.io/royal-armory/

조선의 명검 4종과 검집 노리개 4종, 그리고 「Modern Hanbok — Royal Fusion Vol. 1」의 한복 모델 4인을
360° 회전 · +10 강화 · 검기 모션으로 감상하는 인터랙티브 쇼케이스입니다.

## 두 개의 탭

### ⚔ 조선의 검 — Royal Swords
| 등급 | 검 | 한자 | 기본 공격력 / 검기 |
|---|---|---|---|
| ROYAL · 로열 (왕검) | 사인검 | 四寅劍 | 320 / 210 |
| EPIC · 에픽 (장군검) | 대장군 환도 | 大將軍 環刀 | 240 / 160 |
| RARE · 레어 (어사·호위검) | 별운검 | 別雲劍 | 180 / 110 |
| COMMON · 커먼 (군사검) | 군도 | 軍刀 | 110 / 60 |

- 카드를 클릭하면 **360° 3D 턴테이블 회전**, 무대를 드래그해 자유 회전.
- **+1 강화 / +10 완강 / 초기화** — 검마다 강화 단계가 따로 저장됩니다.
  강화 1단계마다 공격력 +14% · 치명타 +1.6%p · 검기 +16% · 방어관통 +0.8%p · 보스 데미지 +2%p · 행운 +3.
- **검집 노리개 5슬롯** (장착 안 함 + 4종) — 고르면 검 옆에 실제로 노리개가 매달리고
  능력치가 기본 + 강화 + 노리개로 실시간 합산됩니다.

| 노리개 | 등급 | 보너스 |
|---|---|---|
| 장착 안 함 | — | — |
| 비취 옥 노리개 | Rare | 행운 +12 · 치명타 +5%p · 검기 +8 |
| 홍금 대삼작 노리개 | Epic | 공격력 +45 · 검기 +40 |
| 미드나이트 용문 노리개 | Epic | 방어관통 +12%p · 보스 데미지 +20%p |
| 황금 왕실 매듭 노리개 | Royal | 전체 스탯 상승(공격력 +30 · 치명타 +3%p · 검기 +30 · 관통 +4%p · 보스 +6%p · 행운 +8) + **황금 왕실 검기** 강화 |

- **[휘두르기]** — 현재 능력치에 비례한 일격 파워로 2.9초 시네마틱 검기 모션:
  - 검기 등급: +0–2 **청광(靑光)** · +3–5 **금광(金光)** · +6–8 **청룡(蒼龍劍氣)** · +9–10 **홍룡(紅龍劍氣)**
  - 노리개에 따라 색·이펙트가 바뀝니다(황금 왕실 매듭 → 황금 왕실 검기, 미드나이트 → 파공(破甲) 검기 등).
  - Canvas 검기 아크 · 잔상 · 충격파 링 · 용 두상/용신 · 파티클 · 화면 진동 · WebAudio 효과음.
  - **일격 파워 = (공격력 + 검기×1.15) × (1 + 치명타×0.55%) × (1 + 관통×0.45%) × (1 + 보스×0.30%) + 행운×1.5**
  - 팝업에 `기본 → 강화 +N 기여 → 노리개 기여` 내역이 함께 표시됩니다.

### 🎎 한복 모델 — Hanbok Models
공주 서연 · 궁녀 하나 · 왕자 재현 · 선비 민준 (Vol.1 투명 PNG 768×1152 · neutral / smile / determined).
- 클릭 → 360° 회전 + 클로즈업 줌 + **무표정 → 미소** 전환(여성: *매혹적인 미소* / 남성: *꽃미남 미소*), 벚꽃잎(여성) · 금분(남성) 파티클.
- 표정 버튼(무표정 / 미소 / 결의), 클로즈업 토글, 능력치 7종(0–100) 바, **itch.io에서 구매** 링크.

## 브랜드 인장 · 디지털 소유권 서명
- 김남진 금박 인장(`work/brand-logo/kimnamjin/final/knj_seal_transparent.png`)을
  상단 브랜드 로고 · 무대 우측 하단 워터마크(opacity 0.20) · 페이지 모서리(0.06) ·
  미리보기 이미지/OG 커버(0.22–0.26)에 은은하게 배치했습니다.
- 모든 PNG(검 4 · 노리개 4 · 한복 PNG 12 · 인장 · OG 커버 · 미리보기)에:
  - PNG tEXt 메타데이터: `Author: Kim Nam Jin (김남진) / Ivy Studio`, `Copyright`, `Ownership-Hash`
  - **비가시성 LSB 스테가노그래피 서명**: RGB 채널 LSB에 `KNJRA1` + `SHA256(pixel content)` 38바이트 삽입
    (컷아웃 PNG는 투명 픽셀에 먼저 삽입 → 눈으로는 픽셀 변화 0).
- `SHA256_MANIFEST.json` — 쇼케이스에 쓰이는 모든 파일의 SHA-256, PNG별 content hash·서명 여부, manifest digest 기록.

## 구조
```
index.html · css/style.css · js/{data,audio,fx,app}.js
assets/swords/png/        검 4종 투명 PNG (768×1536) + 480 webp
assets/norigae/           노리개 4종 PNG(512) + 256 webp
assets/characters/        한복 모델 4인 × 3표정 webp + PNG 마스터(768×1152)
assets/brand/             knj_seal_256/512.png · webp
assets/og-cover.png       1200×630 OG 커버
preview/                  컨택트시트
shots/                    Playwright QA 스크린샷
SHA256_MANIFEST.json      디지털 소유권 서명 기록
```

## 검증
Playwright 실브라우저 QA — 데스크톱 1440×900 · 모바일 390×844:
검 4종 선택/회전 · +10 강화 · 노리개 5슬롯 · 능력치 합산 · 검기 파워/등급/팝업 · 한복 4인 미소/클로즈업/표정/링크 ·
콘솔 에러 0 · 깨진 이미지 0 · 모바일 가로 넘침 0 → **209/209 PASS** (`stage/qa_report.json`).

---
© 2026 김남진 (Kim Nam Jin) · Ivy Studio. AI-assisted original artwork.
itch.io: https://ivystudio.itch.io/ · Vol.1 한복 팩: https://ivystudio.itch.io/modern-hanbok-royal-fusion-vol-1
