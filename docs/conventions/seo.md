# SEO

## 사이트 정보 원천

사이트 이름, URL, 설명, 인물 정보 등 SEO에 사용하는 값은 `src/lib/site.ts`에 모아둡니다. 이력서 데이터 연동 시 이 파일로 통합됩니다.

## 메타데이터

`app/layout.tsx`에서 `metadata` export로 기본값을 설정합니다.

| 항목                  | 값                                                              |
| --------------------- | --------------------------------------------------------------- |
| metadataBase          | `https://www.myu-developer.me`                                  |
| title 기본값          | `김규리 \| 프론트엔드 개발자`                                   |
| title 템플릿          | `%s \| 김규리 포트폴리오`                                       |
| description           | `{직무} {이름}의 포트폴리오입니다.` (site.ts, profile에서 만듦) |
| openGraph description | 대표 문구 `profile.tagline`                                     |
| openGraph type        | `website`                                                       |
| locale                | `ko_KR`                                                         |
| twitter card          | `summary_large_image`                                           |

- 하위 페이지는 `metadata` export에서 `title`만 지정하면 템플릿이 적용됩니다.
- 제목 규칙은 `src/lib/siteTitle.ts` 한곳에 둡니다 (구분자는 세로선 `|`, 꼬리는 「이름 포트폴리오」). 프로젝트 글은 글 제목, 404는 「페이지를 찾을 수 없어요」, 오류 페이지(`error.tsx`·`global-error.tsx`)는 「문제가 생겼어요」에 같은 꼬리가 붙습니다. 클라이언트 오류 페이지는 metadata를 내보낼 수 없어 `<title>`을 직접 둡니다.
- `alternates.canonical`은 각 페이지 경로 기준으로 설정합니다.

### 프레임별 메타데이터

각 프레임 라우트마다 `title`과 `description`을 따로 둡니다.

| 프레임    | 경로         | title                                               |
| --------- | ------------ | --------------------------------------------------- |
| 첫 화면   | `/`          | 김규리 \| 프론트엔드 개발자 (기본값, 템플릿 미적용) |
| 소개      | `/about`     | 소개 \| 김규리 포트폴리오                           |
| 경력      | `/career`    | 경력 \| 김규리 포트폴리오                           |
| 프로젝트  | `/projects`  | 프로젝트 \| 김규리 포트폴리오                       |
| 기술      | `/skills`    | 기술 \| 김규리 포트폴리오                           |
| 학력·자격 | `/education` | 학력·자격 \| 김규리 포트폴리오                      |
| 연락처    | `/contact`   | 연락처 \| 김규리 포트폴리오                         |

- 값은 `containers/canvas`의 `getFrameMetadata(frameId)`가 만듭니다. title은 프레임 이름(`FRAMES`의 `label`)에 템플릿이 붙고, canonical은 프레임 경로입니다.
- description은 `src/containers/canvas/_lib/frames.ts`의 `description`을 쓰고, 비어 있으면 사이트 기본 설명(`SITE.description`)을 씁니다. 프레임별 문구는 아직 비어 있습니다.
- openGraph·twitter의 제목·설명은 루트 값을 공유합니다. 이미지(og:image·twitter:image)도 사이트 대표 하나를 공유합니다 (아래 「OG 이미지」).

## viewport & theme-color

`viewport` export에서 라이트/다크별 `theme-color`를 설정합니다. 값은 `tokens.css`의 `--color-bg-base`와 일치시킵니다.

| 모드  | 색상                 |
| ----- | -------------------- |
| light | `#ffffff` (gray-0)   |
| dark  | `#111316` (gray-950) |

## 아이콘

Next.js 파일 규칙을 사용합니다.

| 파일                 | 용도                                           |
| -------------------- | ---------------------------------------------- |
| `app/icon.png`       | 브라우저 파비콘 (웃는 커서, 512px)             |
| `app/apple-icon.png` | Apple Touch Icon (180px, 바탕을 채운 정사각형) |

`app/favicon.ico`도 같은 그림이고, 왼쪽 위 상자의 아이콘(`public/brand/cursor-icon.png`)도 같은 그림을 씁니다.

## OG 이미지

`app/opengraph-image.tsx`에서 `next/og`의 `ImageResponse`로 빌드 때 정적 PNG(1200×630) **하나**를 만들고, 모든 페이지가 이 이미지를 씁니다 (`src/components/seo/og`). 단순하게: 캔버스 색 바탕, 코랄 짧은 선, 대표 문장(한 줄 소개)을 크게, 아래에 「직함 이름」(구분 기호 없이)만 작게.

- 글꼴: Pretendard 굵기별 정적 원본(otf 400·700, `node_modules/pretendard`). 한글이 깨지지 않게 꼭 넣습니다.
- 색: 이미지 엔진은 CSS 변수를 못 읽어 `src/lib/og/ogTheme.ts`에 토큰과 같은 값을 둡니다. 토큰과 어긋나면 Vitest가 알립니다.

## sitemap & robots

| 파일             | 설명                                                   |
| ---------------- | ------------------------------------------------------ |
| `app/sitemap.ts` | 홈 + 프레임별 라우트 7개 + 프로젝트 케이스 스터디 경로 |
| `app/robots.ts`  | 전체 허용, sitemap 경로 명시                           |

## JSON-LD

루트 레이아웃에 `Person`과 `WebSite` 스키마를 삽입합니다. `src/components/seo/JsonLd.tsx` 컴포넌트를 사용합니다. Person은 이력서 데이터(`content/resume`)에서 `toPersonJsonLd`(`src/lib/resume/jsonLd.ts`)로 만들고, 사이트 URL 등은 `src/lib/site.ts`에서 가져옵니다.

- Person: 이름, jobTitle, description, url, sameAs, alternateName("Myu"). 채워진 경우 email, alumniOf(학력), knowsAbout(기술)도 넣습니다. `TODO` 값은 넣지 않습니다.
- WebSite: name, url
- 페이지별 구조화 데이터(Article 등)가 필요하면 같은 JsonLd 컴포넌트를 재사용합니다.

## 검색 엔진 인증

`metadata.verification`에 Google Search Console과 네이버 서치어드바이저 인증 코드 자리를 TODO로 남겨둡니다. 인증 코드를 받으면 채웁니다.
