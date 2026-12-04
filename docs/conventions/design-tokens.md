# Design Tokens

값의 원천은 `src/styles/tokens.css`입니다. 이 문서는 토큰의 이름과 용도를 정리하며, 토큰을 추가·변경하면 이 문서도 함께 갱신합니다.

값과 견본은 사이트의 [`/dev/design-system`](/dev/design-system)에서 볼 수 있습니다. 이 페이지는 `tokens.css`를 빌드 때 읽어(`src/lib/design-tokens/parseTokens.ts`) 그룹 주석(`/* ---------- 제목 ---------- */`)별로 보여 주므로, 새 그룹을 만들 때는 이 주석 형식을 지키고 `containers/design-system/_lib/tokenSections.ts`에 제목·설명을 더합니다.

## 계층

| 계층                | 역할                                               | 참조 가능 위치        |
| ------------------- | -------------------------------------------------- | --------------------- |
| primitive           | raw 값 (`--color-gray-500`, `--color-coral-600`)   | `tokens.css` 안에서만 |
| semantic            | 의미 부여 (`--color-text-primary`)                 | 모든 컴포넌트         |
| 수치형·모션·z-index | 단일 계층 (`--spacing-16`, `--motion-press-scale`) | 모든 컴포넌트         |

라이트/다크 전환은 semantic 토큰만 재정의해서 처리합니다. 그라데이션도 semantic 색상을 참조하므로 테마에 따라 함께 바뀝니다. 다크 재정의는 `@media screen` 안에 있어 인쇄는 테마와 상관없이 늘 라이트입니다.

## 이름 규칙

모든 토큰에 적용합니다.

- **전역 토큰 기준:** 전역 토큰은 두 곳 이상에서 쓰이거나, 테마·디자인 결정에 해당하는 값만 둡니다. 한 컴포넌트에서만 쓰는 장식 값은 그 컴포넌트 CSS의 로컬 변수로 둡니다 (예: `Canvas.module.css`의 `--dot-size`·`--dot-gap`, `IconButton.module.css`의 `--icon-button-size`).
- **로컬 변수 이름:** 컴포넌트 CSS 안에서 `.root`에 선언하고, 전역 토큰과 겹치지 않는 짧은 이름을 씁니다 (`--dot-gap`, `--stack-gap`).
- **크기 토큰:** 값을 드러내는 이름. 고정 크기는 `--font-size-{px}`, 유동 크기는 `--font-size-{min}-{max}`처럼 px 값을 이름에 씁니다. 값이 바뀌면 이름도 바꿉니다.
- **비활성 상태:** `--opacity-disabled` 하나로 표현합니다. 비활성 전용 색 토큰(`--color-text-disabled` 등)은 만들지 않습니다.
- **보류 토큰:** 쓰임이 정해지지 않은 토큰은 표에 "보류"로 표시하고 재검토 시점을 적습니다.

## 색상 (semantic)

| 토큰                               | 용도                                                                                                |
| ---------------------------------- | --------------------------------------------------------------------------------------------------- |
| `--color-text-primary`             | 본문, 제목                                                                                          |
| `--color-text-secondary`           | 보조 설명, 메타 정보                                                                                |
| `--color-text-tertiary`            | 캡션, 비활성에 가까운 정보                                                                          |
| `--color-text-inverse`             | 반전 배경 위 텍스트                                                                                 |
| `--color-text-accent`              | 링크, 강조                                                                                          |
| `--color-text-on-accent`           | 강조 배경 위 텍스트                                                                                 |
| `--color-text-danger` / `-success` | 상태 표시 (보류: Phase 2에서 연락처·모바일 구성 확정 후 재검토)                                     |
| `--color-bg-base`                  | 페이지 배경                                                                                         |
| `--color-bg-subtle`                | 섹션 구분 배경                                                                                      |
| `--color-bg-muted`                 | 태그, 스켈레톤 등                                                                                   |
| `--color-bg-elevated`              | 카드, 팝오버, 다이얼로그                                                                            |
| `--color-bg-inverse`               | 반전 영역 (툴팁 등)                                                                                 |
| `--color-bg-accent` / `-hover`     | 주요 버튼                                                                                           |
| `--color-bg-accent-subtle`         | 강조 배경 (선택된 탭 등)                                                                            |
| `--color-bg-highlight`             | 형광펜처럼 아주 옅은 배경 (여백 메모가 달린 구절, 넓은 프레임)                                      |
| `--color-bg-floating`              | 반투명 플로팅 UI (blur와 함께). 하단 메뉴 바 유리 배경 (56%)                                        |
| `--color-border-glass`             | 유리 플로팅 UI 가장자리 빛 테두리                                                                   |
| `--color-bg-dim`                   | 오버레이 딤                                                                                         |
| `--color-bg-code`                  | 코드 블록                                                                                           |
| `--color-bg-screenshot`            | 글 안 화면 그림 바탕 (Figure). 테마와 상관없이 흰색 (다크 그림이 있는 Figure는 `--color-bg-subtle`) |
| `--color-bg-card`                  | 프레임 안 카드 (기술, 프로젝트). 프레임 바탕에 글자색 4%                                            |
| `--color-bg-chip`                  | solid 칩 (Tag). 프레임 바탕에 글자색 9%                                                             |
| `--color-bg-canvas`                | 캔버스 바탕 (프레임 바깥)                                                                           |
| `--color-bg-canvas-dot`            | 캔버스 점 무늬                                                                                      |
| `--color-border-default`           | 기본 테두리, 구분선                                                                                 |
| `--color-border-subtle`            | 약한 구분선                                                                                         |
| `--color-border-strong`            | 입력 요소 테두리                                                                                    |
| `--color-border-danger`            | 입력 요소 오류 테두리 (`Input`·`Textarea`)                                                          |
| `--color-border-focus`             | 포커스 링                                                                                           |
| `--color-border-accent`            | 강조 테두리 (프로젝트 카드 호버)                                                                    |

### 시안 기반 임시 값

> **시안 기반 임시 값, 디자인 확정 시 교체.** 아래 값은 `docs/design/mockup-spec.md` 「색」에서 가져온 임시 디자인입니다. 디자인이 확정되면 primitive 값만 교체합니다.

추가한 primitive:

| primitive                                              | 값                                                        | 시안 용도                            |
| ------------------------------------------------------ | --------------------------------------------------------- | ------------------------------------ |
| `--color-warm-gray-100` / `-150` / `-200` / `-300`     | `#efede8` / `#e6e3dc` / `#e2dfd8` / `#cfcac0`             | 캔버스 / 구분선 / 프레임 테두리 / 점 |
| `--color-warm-gray-700` / `-800` / `-950`              | `#38352f` / `#2e2b27` / `#0f0e0c`                         | 다크: 테두리 / 구분선·점 / 캔버스    |
| `--color-gray-550`                                     | `#6e757f`                                                 | 약한 글자                            |
| `--color-gray-650`                                     | `#5f6670`                                                 | 보조 글자                            |
| `--color-coral-50` / `-300` / `-400` / `-600` / `-700` | `#fdecf1` / `#ff93b5` / `#f5729c` / `#c7365f` / `#a82a52` | 포인트 (시안의 파랑 대신)            |

따뜻한 회색은 캔버스·테두리에만 씁니다. 글자색은 기존 gray 계열을 유지합니다. 다크 모드는 시안에 없어서 라이트와 같은 대비 관계로 정했습니다(프레임 대 캔버스 약 1.15, 테두리 대 프레임 약 1.35, 점 대 캔버스 약 1.4).

텍스트 대비 (WCAG AA 4.5:1):

| 조합                                    | 라이트 | 다크  |
| --------------------------------------- | ------ | ----- |
| `text-primary` / 프레임 (`bg-elevated`) | 16.71  | 15.85 |
| `text-secondary` / 프레임               | 5.80   | 11.32 |
| `text-secondary` / 캔버스               | 4.96   | 13.07 |
| `text-tertiary` / 프레임                | 4.65   | 7.99  |
| `text-accent` / 프레임                  | 6.74   | 8.03  |
| `text-accent` / 캔버스                  | 5.76   | 9.27  |
| `text-on-accent` / `bg-accent`          | 5.10   | 5.10  |

- `text-tertiary`는 캔버스 위(라이트 3.98)에서 AA에 못 미치므로 프레임 안에서만 씁니다. 캔버스 위 글자(프레임 이름표 등)는 `text-secondary` 이상을 씁니다.
- 포인트는 코랄입니다 (PORTFOLIO-24에서 시안의 파랑 `#2f66dd`를 교체). `coral-600`을 배경·포커스에 쓰고, 글자(`text-accent`)는 캔버스 위 대비를 위해 `coral-700`을 씁니다. 다크는 글자 `coral-300`, 포커스 `coral-400`(프레임 대비 6.18)입니다.

## 그라데이션

| 토큰                     | 용도                                                                          |
| ------------------------ | ----------------------------------------------------------------------------- |
| `--gradient-accent`      | 강조 텍스트(`background-clip: text`), 배지                                    |
| `--gradient-hero-glow`   | 히어로 영역 배경 광원                                                         |
| `--gradient-fade-bottom` | 접힌 콘텐츠 하단 페이드 (보류: Phase 2에서 연락처·모바일 구성 확정 후 재검토) |
| `--gradient-skeleton`    | 스켈레톤 shimmer                                                              |

## 타이포그래피

### 폰트 서브셋

Pretendard는 배포에서 **사이트에 쓰는 글자만 남긴 서브셋** 한 파일(`src/styles/fonts/generated/pretendard.woff2`, 가변 폰트, 굵기 400~700)로 씁니다. 렌더링을 막는 다이나믹 서브셋 CSS와 한글 조각 여러 개(첫 화면 ≈288KB) 대신 ≈53KB 하나를 preload해, 첫 페인트부터 Pretendard로 그립니다.

- 불러오기: `next/font/local`(`src/styles/fonts/index.ts`)이 해시 파일명·preload를 맡고, `--font-pretendard` 변수로 `--font-family-sans` 맨 앞에 들어갑니다.
- 만들기: 자동입니다. `yarn build` 전(`prebuild`)에 `scripts/build-font.mjs`가 이력서 데이터(`content/resume`)·프로젝트 글(`content/projects`)·UI 문자열(`src`의 문자열·JSX 텍스트, 주석 제외)에서 글자를 모으고, ASCII 인쇄 문자와 날짜 단위(년·월·일)를 더해 서브셋을 만듭니다. 대체 글리프(GSUB)는 남기지 않습니다 (`tabular-nums`는 고정폭 시스템 폰트에만 씁니다). 빌드마다 지금 내용으로 만들어 빠지는 글자가 없습니다.
- 개발 서버: `yarn dev` 전(`predev`)에 원본 전체를 같은 위치에 복사합니다. 문구를 바꿔도 새 글자가 바로 보입니다.
- 결과 파일은 커밋하지 않습니다 (`.gitignore`). 문구를 바꿔도 폰트 diff가 생기지 않습니다.
- 새 굵기 토큰이 400~700 밖이면 `scripts/build-font.mjs`의 굵기 범위도 함께 바꿉니다.
- OG 이미지: 굵기별 정적 원본(`node_modules/pretendard`의 otf 400·700)을 그대로 읽습니다. OG 이미지 엔진(`next/og`)은 woff2·가변 폰트를 읽지 못합니다. 빌드 때 정적으로 만들어 브라우저로 보내지 않습니다.

### 폰트 대체 보정 (CLS 방지)

폰트가 도착하기 전을 위해 운영체제별 대체 폰트에 `size-adjust` 등을 직접 적용합니다. 그래서 `next/font`의 자동 보정(`adjustFontFallback`)은 끕니다. 서브셋도 원본과 메트릭(UPM·ascent·descent)이 같습니다.

**Pretendard Variable 메트릭:** UPM 2048, ascent 1950, descent 494, lineGap 0

**계산 방식** (Next.js 폰트 대체 보정과 동일):

```
pRatio = (pretendardAscent + pretendardDescent) / pretendardUPM
fRatio = (fallbackAscent + fallbackDescent) / fallbackUPM
size-adjust       = pRatio / fRatio
ascent-override   = (pretendardAscent / pretendardUPM) / sizeAdjust
descent-override  = (pretendardDescent / pretendardUPM) / sizeAdjust
line-gap-override = 0 (Pretendard lineGap이 0)
```

| 대체 폰트                 | OS            | UPM  | ascent | descent | size-adjust | ascent-override | descent-override |
| ------------------------- | ------------- | ---- | ------ | ------- | ----------- | --------------- | ---------------- |
| Apple SD Gothic Neo       | macOS·iOS     | 1000 | 900    | 300     | 99.65%      | 95.55%          | 24.20%           |
| 맑은 고딕 (Malgun Gothic) | Windows       | 2048 | 2167   | 533     | 90.52%      | 105.19%         | 26.65%           |
| Noto Sans KR              | Android·Linux | 1000 | 1160   | 288     | 82.41%      | 115.53%         | 29.27%           |

메트릭 출처: Apple SD Gothic Neo는 macOS fontTools 실측 + Playwright 실측 보정, 맑은 고딕은 Microsoft Typography 공식 사양, Noto Sans KR은 Google Fonts 메타데이터.

### 타이포그래피 규칙

- **텍스트 스타일** (`typography.module.css`): "종류 + 크기" 패턴 (`headingLg`, `bodyMd`, `monoSm` 등). 용도 이름(hero, section)은 쓰지 않음. 용도는 컴포넌트가 정함.
- 컴포넌트는 `--font-size-*` 토큰을 직접 쓰지 않고 항상 텍스트 스타일만 사용 (`Text`/`Heading` 컴포넌트 또는 `composes`). 크기 토큰을 참조하는 곳은 `typography.module.css` 하나뿐이어야 함.
- `font-size: inherit`, `1em`처럼 부모 크기를 따르는 경우만 예외.
- 굵기만 다른 변형(`bodyMdBold` 등)은 만들지 않음. 본문 속 강조는 `<strong>`에 전역 스타일로 처리.
- 새 크기가 필요하면 토큰을 직접 쓰지 말고 텍스트 스타일을 추가한 뒤 이 문서에 기록.

### 텍스트 스타일 표

| 스타일      | size (토큰)               | weight   | line-height | letter-spacing | font               | 용도                    |
| ----------- | ------------------------- | -------- | ----------- | -------------- | ------------------ | ----------------------- |
| `display`   | `--font-size-48-72` 48→72 | bold     | tight       | tight          | sans               | 첫 화면 이름            |
| `headingXl` | `--font-size-36-56` 36→56 | bold     | tight       | tight          | sans               | 첫 화면 한 줄 소개      |
| `headingLg` | `--font-size-28-40` 28→40 | bold     | tight       | tight          | sans               | 섹션 제목               |
| `headingMd` | `--font-size-20-24` 20→24 | semibold | snug        | tight          | sans               | 회사명, 프로젝트 제목   |
| `headingSm` | `--font-size-18` 18       | semibold | snug        | normal         | sans               | 작은 소제목             |
| `bodyLg`    | `--font-size-18` 18       | regular  | relaxed     | normal         | sans               | 소개·케이스 스터디 본문 |
| `bodyMd`    | `--font-size-16` 16       | regular  | normal      | normal         | sans               | 일반 본문               |
| `bodySm`    | `--font-size-14` 14       | regular  | normal      | normal         | sans               | 여백 메모, 보조 설명    |
| `labelMd`   | `--font-size-15` 15       | medium   | snug        | normal         | sans               | 메뉴, 버튼, 링크        |
| `labelSm`   | `--font-size-12` 12       | semibold | snug        | wide           | sans               | 칩, 태그                |
| `caption`   | `--font-size-13` 13       | regular  | snug        | normal         | sans               | 부가 설명               |
| `monoMd`    | `--font-size-15` 15       | regular  | snug        | normal         | mono, tabular-nums | 연도, 섹션 번호, 기간   |
| `monoSm`    | `--font-size-12` 12       | regular  | snug        | normal         | mono, tabular-nums | 작은 고정폭             |

숫자가 바뀌는 곳(숫자 롤링, 지표)은 `font-variant-numeric: tabular-nums`를 함께 씁니다.

## 간격

`--spacing-{px}`: 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 120

| 범위   | 주 용도                         |
| ------ | ------------------------------- |
| 2–8    | 아이콘과 텍스트 사이, 태그 내부 |
| 12–24  | 컴포넌트 내부 패딩, 요소 간 gap |
| 32–64  | 섹션 내부 블록 간격             |
| 80–120 | 섹션 간 간격                    |

## 라운드·테두리·포커스

| 토큰                             | 용도                                 |
| -------------------------------- | ------------------------------------ |
| `--radius-4`                     | 인라인 코드, 작은 태그               |
| `--radius-8`                     | 입력 요소, 작은 버튼                 |
| `--radius-12`                    | 버튼, 카드                           |
| `--radius-16`                    | 큰 카드, 이미지                      |
| `--radius-24`                    | 다이얼로그, 바텀시트                 |
| `--radius-round`                 | pill, 원형 (9999px를 직접 쓰지 않음) |
| `--border-width-1` / `-2`        | 테두리 두께                          |
| `--focus-ring-width` / `-offset` | 포커스 링                            |

## 그림자·블러·투명도

| 토큰                       | 용도                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `--shadow-sm`              | 카드 기본                                                                            |
| `--shadow-md`              | 카드 hover, 드롭다운                                                                 |
| `--shadow-lg`              | 팝오버                                                                               |
| `--shadow-overlay`         | 다이얼로그, 바텀시트                                                                 |
| `--shadow-frame`           | 캔버스 프레임 (시안 기반 임시 값)                                                    |
| `--shadow-floating`        | 플로팅 UI: 왼쪽 위 이름 상자, 오른쪽 위 버튼 상자 (시안 기반 임시 값)                |
| `--shadow-floating-glass`  | 하단 메뉴 바 (유리: 위쪽 안쪽 하이라이트 + raised 그림자)                            |
| `--shadow-floating-raised` | 메뉴 바보다 더 뜬 플로팅 UI (시안 기반 임시 값)                                      |
| `--blur-floating`          | 플로팅 UI `backdrop-filter` (20px)                                                   |
| `--saturate-floating`      | 플로팅 UI `backdrop-filter`의 채도 (유리 뒤 색을 살림)                               |
| `--blur-overlay`           | 오버레이 딤 블러                                                                     |
| `--blur-cover`             | 글 커버의 번진 배경 (48px)                                                           |
| `--brightness-cover`       | 글 커버 번진 배경의 밝기 (라이트 1, 다크 0.4)                                        |
| `--opacity-disabled`       | 비활성 요소. 비활성 표현은 이 토큰 하나로 통일하고 비활성 전용 색 토큰은 만들지 않음 |

## 유동 토큰

`clamp()`로 뷰포트 360px → 1280px 구간에서 선형 보간합니다. 자세한 계산은 [responsive.md](responsive.md)를 참고합니다.

| 토큰                | clamp 값                                   | 모바일 → 최대 |
| ------------------- | ------------------------------------------ | ------------- |
| `--font-size-48-72` | `clamp(3rem, 2.41rem + 2.61vw, 4.5rem)`    | 48→72px       |
| `--font-size-36-56` | `clamp(2.25rem, 1.76rem + 2.17vw, 3.5rem)` | 36→56px       |
| `--font-size-28-40` | `clamp(1.75rem, 1.46rem + 1.3vw, 2.5rem)`  | 28→40px       |
| `--font-size-20-24` | `clamp(1.25rem, 1.15rem + 0.43vw, 1.5rem)` | 20→24px       |
| `--layout-gutter`   | `clamp(1.25rem, 0.76rem + 2.17vw, 2.5rem)` | 20→40px       |

## 레이아웃

| 토큰                            | 값                                                         | 용도                                                                                                                                                                                                                                         |
| ------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--layout-prose-max`            | 720px                                                      | 본문 글 최대 폭 (본문 18px에서 한 줄 한글 40자 안팎의 가독성 기준)                                                                                                                                                                           |
| `--layout-prose-min`            | 560px                                                      | 여백 메모와 나란히 놓일 때 본문 최소 폭                                                                                                                                                                                                      |
| `--layout-page-max`             | 1440px                                                     | 프레임·단독 페이지(`Container width="page"`) 최대 폭(좌우 여백 포함). 큰 화면에서도 프레임 비율이 화면과 비슷하게 유지되는 값. 콘텐츠 최대 폭은 여기서 `--layout-gutter` × 2를 뺀 값(최대 1360px). 타임라인, 목록 등은 콘텐츠 폭을 전부 사용 |
| `--layout-note-width`           | 240px                                                      | 여백 메모 고정 폭                                                                                                                                                                                                                            |
| `--layout-gutter`               | clamp 20→40px                                              | 프레임 안쪽 좌우 여백 (유동 토큰)                                                                                                                                                                                                            |
| `--layout-frame-peek`           | fine: clamp 32→72px, coarse: 12px                          | 옆 프레임 노출 폭. `@media (pointer: coarse)`에서 12px로 재정의                                                                                                                                                                              |
| `--layout-frame-gap`            | fine: clamp 16→40px, coarse: 12px                          | 프레임 사이 간격. `@media (pointer: coarse)`에서 12px로 재정의                                                                                                                                                                               |
| `--layout-floating-bar-padding` | `--spacing-4` (4px)                                        | 플로팅 바 위아래 안쪽 여백                                                                                                                                                                                                                   |
| `--layout-floating-bar-height`  | `--size-touch-target` + padding × 2 = 52px                 | 플로팅 바 높이 (터치 영역 + 안쪽 여백)                                                                                                                                                                                                       |
| `--layout-floating-top`         | bar-height + `--spacing-12` + safe-area = 64px + safe-area | 상단 플로팅 UI 영역. scroll-padding, sticky top 계산에 사용                                                                                                                                                                                  |
| `--layout-floating-bottom`      | bar-height + `--spacing-20` + safe-area = 72px + safe-area | 하단 메뉴 바 영역. scroll-padding, 프레임 끝 안내 위치에 사용                                                                                                                                                                                |

### 조작 요소 크기

| 토큰                  | 값   | 용도                                                                            |
| --------------------- | ---- | ------------------------------------------------------------------------------- |
| `--size-touch-target` | 44px | 터치 기기(`pointer: coarse`) 최소 터치 영역. 버튼 min-size, 플로팅 바 높이 계산 |
| `--size-icon-sm`      | 16px | Icon `size="sm"`                                                                |
| `--size-icon-md`      | 20px | Icon `size="md"` (기본)                                                         |
| `--size-icon-lg`      | 24px | Icon `size="lg"`                                                                |

### 캔버스

점 무늬 색은 테마에 따라 바뀌므로 전역 토큰(`--color-bg-canvas`, `--color-bg-canvas-dot`)입니다. 점 크기·간격은 캔버스에서만 쓰는 장식 값이라 `Canvas.module.css`의 로컬 변수(`--dot-size`, `--dot-gap`)로 둡니다. 프레임 바탕은 `--color-bg-elevated`, 테두리는 `--color-border-default`, 그림자는 `--shadow-frame`을 씁니다. 점 간격은 시안대로 22px입니다.

## 모션

### 기본

| 토큰                   | 값           | 용도                          |
| ---------------------- | ------------ | ----------------------------- |
| `--duration-instant`   | 100ms        | 누름                          |
| `--duration-fast`      | 150ms        | hover, 색 변화                |
| `--duration-normal`    | 250ms        | 대부분의 등장·퇴장            |
| `--duration-slow`      | 400ms        | 스프링 복귀, 페이지 전환      |
| `--duration-slower`    | 600ms        | 테마 원형 확산                |
| `--ease-standard`      | cubic-bezier | 일반 전환                     |
| `--ease-out`           | cubic-bezier | 등장                          |
| `--ease-in`            | cubic-bezier | 퇴장                          |
| `--ease-in-out`        | cubic-bezier | 자리 옮김 (메뉴 바 현재 표시) |
| `--ease-spring-gentle` | `linear()`   | 인디케이터, 바텀시트          |
| `--ease-spring-bounce` | `linear()`   | 누름 후 복귀                  |

### 애니메이션별

| 애니메이션                                                     | 토큰                                                                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 누름 피드백                                                    | `--motion-press-scale`, `--motion-press-duration`, `--motion-release-duration`, `--motion-release-ease` |
| 카드 hover                                                     | `--motion-hover-lift`, `--motion-hover-duration`                                                        |
| 목록 행 hover (화살표가 앞으로)                                | `--motion-hover-shift`, `--motion-hover-duration`                                                       |
| 페이지 전환                                                    | `--motion-page-duration`, `--motion-page-ease`                                                          |
| 테마 원형 확산                                                 | `--motion-theme-reveal-duration`, `--motion-theme-reveal-ease`                                          |
| 다이얼로그                                                     | `--motion-dialog-duration`, `--motion-dialog-ease`, `--motion-dialog-scale-from`                        |
| 바텀시트 (보류: Phase 2에서 연락처·모바일 구성 확정 후 재검토) | `--motion-sheet-duration`, `--motion-sheet-ease`                                                        |
| 토스트                                                         | `--motion-toast-duration`                                                                               |
| 캔버스 카메라 이동 (거리에 따라 최소~최대)                     | `--motion-camera-min-duration`, `--motion-camera-max-duration`                                          |
| 레이아웃 모핑 인디케이터                                       | `--motion-indicator-duration`, `--motion-indicator-ease`                                                |
| 위치를 옮겨 가는 인디케이터 (메뉴 바 현재 표시)                | `--motion-indicator-move-duration`, `--motion-indicator-move-ease`                                      |

### reduced motion

`prefers-reduced-motion: reduce`일 때 `tokens.css`에서 한 번에 재정의합니다. scale·이동 값은 중립(1, 0)으로, 스프링 곡선은 `--ease-standard`로 바뀌고, 테마 확산과 인디케이터 이동은 즉시 전환됩니다. 컴포넌트는 따로 분기하지 않습니다.

## 인쇄

| 토큰                     | 값        | 용도                                                                      |
| ------------------------ | --------- | ------------------------------------------------------------------------- |
| `--print-page-margin`    | 14mm 16mm | A4 쪽 여백 (위아래 · 좌우, `src/styles/print.css`의 `@page`)              |
| `--print-root-font-size` | 81.25%    | 인쇄 때 `html` 글자 크기 (13px). rem 토큰(글자·간격)이 같은 비율로 줄어듦 |

## z-index

| 토큰            | 값  | 대상                                                 |
| --------------- | --- | ---------------------------------------------------- |
| `--z-skip-link` | 500 | 본문 바로가기 링크 (포커스 시에만 보임, 항상 최상단) |
| `--z-toast`     | 400 | 토스트                                               |
| `--z-overlay`   | 300 | 직접 구현 오버레이 (바텀시트, 모바일 메뉴)           |
| `--z-dropdown`  | 200 | 드롭다운, 툴팁                                       |
| `--z-sticky`    | 100 | 스크롤 헤더, 읽기 진행률, sticky 목차                |
| `--z-raised`    | 10  | hover로 떠오르는 카드                                |
| `--z-base`      | 0   | 기본                                                 |

`<dialog>`(프로젝트 모달 등)는 top layer에 뜨므로 이 표의 대상이 아닙니다.
