/**
 * 이력서 데이터 타입. 원본은 content/resume/*.ts.
 * 첫 화면, 경력 타임라인, 기술·학력 프레임, Person JSON-LD, 인쇄 이력서가 같은 데이터를 쓴다.
 */

/** 아직 채우지 않은 값. 형식 검사를 건너뛰고, 화면·JSON-LD·평문에서는 빠진다 */
export const TODO = 'TODO';
export type Todo = typeof TODO;

/** YYYY-MM 또는 TODO */
export type YearMonth = string;

export interface Period {
  start: YearMonth;
  /** 진행 중이면 생략 */
  end?: YearMonth;
}

export interface ResumeLink {
  label: string;
  url: string;
}

export interface ProfileLink extends ResumeLink {
  type: 'github' | 'blog' | 'linkedin' | 'other';
}

export interface Profile {
  name: string;
  /** 사이트 로고, JSON-LD alternateName */
  nickname: string;
  jobTitle: string;
  /** 첫 화면 한 줄 소개 */
  tagline: string;
  /** 첫 화면 보조 문장 */
  subline: string;
  /** 연락처 프레임 큰 문장 */
  contactMessage: string;
  email: string;
  links: readonly ProfileLink[];
}

interface TimelineItemBase<Id extends string = string> {
  id: Id;
  /** 기관 또는 프로젝트명 */
  name: string;
  role: string;
  period: Period;
  /** 한 줄 설명. 회사는 회사 이름 옆에 붙는 짧은 분류 (예: 구매대행, 배송대행 플랫폼) */
  summary: string;
  links: readonly ResumeLink[];
  /** 부트캠프 시기처럼 옅게 표시할 항목 */
  dimmed?: boolean;
}

/** 경력기술서(인쇄)에 쓰는 공식 소속·직함. 사이트는 name·role을 쓴다 */
export interface Affiliation {
  /** 예: (주)회사 */
  company: string;
  department: string;
  title: string;
}

/** 회사에서 한 프로젝트. 프로젝트란 「그 밖의 프로젝트」와 경력기술서가 같은 데이터를 쓴다 */
export interface CareerProject {
  name: string;
  /** 회사 기간 안이어야 한다 */
  period: Period;
  /** 한 줄 설명 */
  summary: string;
  /** 경력기술서용 상세. 한 줄에 한 가지 */
  details: readonly string[];
  /** 쓴 기술 */
  tags: readonly string[];
  /** 케이스 스터디 글 slug (같은 회사를 timelineId로 가리키는 글). 있으면 「그 밖의 프로젝트」에서 빠진다 */
  slug?: string;
}

export interface CompanyTimelineItem<
  Id extends string = string,
> extends TimelineItemBase<Id> {
  lane: 'company';
  /** 성과 요약 (회사 레인만) */
  achievements: readonly string[];
  official: Affiliation;
  /** 이 회사에서 한 프로젝트 (최근 순으로 쓰지 않아도 된다) */
  projects: readonly CareerProject[];
}

export interface SideTimelineItem<
  Id extends string = string,
> extends TimelineItemBase<Id> {
  lane: 'side';
  achievements?: never;
  official?: never;
  projects?: never;
}

/** 프로젝트 글은 글 frontmatter의 timelineId로 연결하고, 여기에는 두지 않는다 */
export type TimelineItem<Id extends string = string> =
  CompanyTimelineItem<Id> | SideTimelineItem<Id>;

export type TimelineLane = TimelineItem['lane'];

export const SKILL_CATEGORIES = [
  'language-framework',
  'ui-styling',
  'data-state',
  'testing-quality',
  'build-deploy',
  'analytics',
  'collaboration',
  'ai',
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const SKILL_CATEGORY_LABEL: Record<SkillCategory, string> = {
  'language-framework': '언어·프레임워크',
  'ui-styling': 'UI·스타일링',
  'data-state': '데이터·상태',
  'testing-quality': '테스트·품질',
  'build-deploy': '빌드·배포',
  analytics: '분석',
  collaboration: '협업',
  ai: 'AI',
};

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface Education {
  school: string;
  major: string;
  degree: string;
  period: Period;
}

export interface Certification {
  name: string;
  issuer: string;
  /** 취득 연월 */
  date: YearMonth;
}

/** 소개 문단 속 연결 텍스트와 그 여백 메모 */
export interface IntroNote {
  text: string;
  note: string;
}

export type IntroSegment = string | IntroNote;

/** 소개 문단. 메모가 없으면 문자열, 있으면 문자열과 IntroNote 조각의 배열 */
export type IntroParagraph = string | readonly IntroSegment[];

export interface Resume {
  profile: Profile;
  /** 소개 문단 */
  intro: readonly IntroParagraph[];
  timeline: readonly TimelineItem[];
  skills: readonly Skill[];
  education: readonly Education[];
  certifications: readonly Certification[];
}
