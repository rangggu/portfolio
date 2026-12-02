/** 케이스 스터디 frontmatter. generateMetadata·OG 이미지·sitemap이 같은 데이터를 쓴다. */
export interface ProjectPeriod {
  /** YYYY-MM */
  start: string;
  /** YYYY-MM. 진행 중이면 생략 */
  end?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

/**
 * 프로젝트 하나 = content/projects/{slug}.mdx 하나. 프로젝트 프레임의 카드도, 글도 여기서 나온다.
 * 본문이 없으면 카드만 있고 글 페이지는 없다 (나중에 본문을 채우면 글이 생긴다)
 */
export const COVER_LAYOUTS = ['framed', 'full'] as const;
export type CoverLayout = (typeof COVER_LAYOUTS)[number];

export interface ProjectFrontmatter {
  title: string;
  /** 글 머리 요약 (결과까지 담은 두세 문장) */
  summary: string;
  /** 카드의 「소개」 한 줄. 글 「소개」 첫 문장을 한 줄로 줄인 것 (선택) */
  intro?: string;
  period: ProjectPeriod;
  /** 쓴 기술. 글 머리의 「기술」 줄. 생략하면 빈 목록 */
  tags: string[];
  /** 맡은 역할. 무엇을 어디서 어디까지 맡았는지 명사형으로 끝낸다. 혼자 맡았으면 「단독」을 밝힌다 (예: 「~부터 ~까지 단독 진행」, 「~ 개발 담당」). 글 머리의 「역할」 줄 (선택) */
  role?: string;
  /** public/projects/{slug}/ 아래 경로 */
  thumbnail: string;
  /** 커버 모양. framed: 번진 배경 위 가운데 그림 (모달, 기기 화면처럼 작은 그림), full: 그림이 커버 폭을 채운다 (페이지 전체 화면). 기본값 framed (선택) */
  coverLayout?: CoverLayout;
  /** 경력 타임라인 항목 id (content/resume/timeline.ts). 카드의 회사(또는 사이드 프로젝트) 묶음. 없는 id면 빌드가 실패한다 */
  timelineId: string;
  /** 바깥 링크 (사이트, GitHub). 글이 없으면 첫 링크가 카드의 대표 링크 */
  links: ProjectLink[];
  /** 프로젝트란 카드 순서 (같은 묶음 안, 1부터 작을수록 앞). 없으면 순서를 정한 카드 뒤에 최근 시작 순 (선택) */
  order?: number;
  /** 초안. 개발 서버에서만 보이고 프로덕션 빌드에서는 모든 곳에서 빠진다. 기본값 false */
  draft: boolean;
}

const YEAR_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

function fail(slug: string, message: string): never {
  throw new Error(`[content/projects/${slug}.mdx] frontmatter: ${message}`);
}

function readString(
  data: Record<string, unknown>,
  key: string,
  slug: string,
): string {
  const value = data[key];
  if (typeof value !== 'string' || value.trim() === '') {
    fail(slug, `${key}는 비어 있지 않은 문자열이어야 합니다`);
  }
  return value;
}

function readYearMonth(value: unknown, key: string, slug: string): string {
  if (typeof value !== 'string' || !YEAR_MONTH.test(value)) {
    fail(
      slug,
      `${key}는 YYYY-MM 형식이어야 합니다 (받은 값: ${String(value)})`,
    );
  }
  return value;
}

function readPeriod(value: unknown, slug: string): ProjectPeriod {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    fail(slug, 'period는 { start, end } 객체여야 합니다');
  }
  const period = value as Record<string, unknown>;
  const start = readYearMonth(period.start, 'period.start', slug);
  if (period.end === undefined) return { start };

  const end = readYearMonth(period.end, 'period.end', slug);
  if (end < start) fail(slug, 'period.end가 period.start보다 앞섭니다');
  return { start, end };
}

function readTags(value: unknown, slug: string): string[] {
  if (value === undefined) return [];
  if (
    !Array.isArray(value) ||
    value.length === 0 ||
    value.some((tag) => typeof tag !== 'string' || tag.trim() === '')
  ) {
    fail(slug, 'tags는 비어 있지 않은 문자열 배열이어야 합니다');
  }
  return value;
}

function readOptionalString(
  data: Record<string, unknown>,
  key: string,
  slug: string,
): string | undefined {
  if (data[key] === undefined) return undefined;
  return readString(data, key, slug);
}

function readLinks(value: unknown, slug: string): ProjectLink[] {
  if (value === undefined) return [];
  const isLink = (link: unknown): link is ProjectLink =>
    typeof link === 'object' &&
    link !== null &&
    typeof (link as ProjectLink).label === 'string' &&
    (link as ProjectLink).label.trim() !== '' &&
    typeof (link as ProjectLink).url === 'string' &&
    /^https?:\/\//.test((link as ProjectLink).url);
  if (!Array.isArray(value) || !value.every(isLink)) {
    fail(slug, 'links는 { label, url(http/https) } 배열이어야 합니다');
  }
  return value.map(({ label, url }) => ({ label, url }));
}

function readOrder(value: unknown, slug: string): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1) {
    fail(slug, 'order는 1 이상의 정수여야 합니다');
  }
  return value;
}

function readCoverLayout(
  value: unknown,
  slug: string,
): CoverLayout | undefined {
  if (value === undefined) return undefined;
  if (!COVER_LAYOUTS.includes(value as CoverLayout)) {
    fail(slug, `coverLayout은 ${COVER_LAYOUTS.join(', ')} 중 하나여야 합니다`);
  }
  return value as CoverLayout;
}

function readDraft(value: unknown, slug: string): boolean {
  if (value === undefined) return false;
  if (typeof value !== 'boolean')
    fail(slug, 'draft는 true 또는 false여야 합니다');
  return value;
}

export function parseProjectFrontmatter(
  data: Record<string, unknown>,
  slug: string,
): ProjectFrontmatter {
  const thumbnail = readString(data, 'thumbnail', slug);
  if (!thumbnail.startsWith(`/projects/${slug}/`)) {
    fail(slug, `thumbnail은 /projects/${slug}/ 아래 경로여야 합니다`);
  }

  const role = readOptionalString(data, 'role', slug);
  const intro = readOptionalString(data, 'intro', slug);
  const order = readOrder(data.order, slug);
  const coverLayout = readCoverLayout(data.coverLayout, slug);

  return {
    title: readString(data, 'title', slug),
    summary: readString(data, 'summary', slug),
    ...(intro && { intro }),
    period: readPeriod(data.period, slug),
    tags: readTags(data.tags, slug),
    ...(role && { role }),
    thumbnail,
    ...(coverLayout && { coverLayout }),
    timelineId: readString(data, 'timelineId', slug),
    links: readLinks(data.links, slug),
    ...(order !== undefined && { order }),
    draft: readDraft(data.draft, slug),
  };
}
