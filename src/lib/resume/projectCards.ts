import type { ProjectLink, ProjectPeriod } from '@/lib/content/frontmatter';
import type { TimelineItem } from './types';

/** 사이드 프로젝트 묶음의 id (회사 묶음은 회사 timeline id). 정렬에 쓴다 */
export const SIDE_GROUP = 'side';

export interface ProjectCard {
  key: string;
  /** 묶음: 회사 timeline id 또는 SIDE_GROUP */
  group: string;
  /** 카드 위 작은 글자: 회사 이름 또는 「사이드 프로젝트」 */
  owner: string;
  name: string;
  period: ProjectPeriod;
  /** 회사 카드: 맡은 역할 (글 머리 「역할」과 같은 문장) */
  role?: string;
  /** 사이드 카드: 한 줄 소개 (이름만으로는 무엇인지 알 수 없어서) */
  intro?: string;
  /** 카드가 여는 글. 본문이 있고 보여 줄 수 있는 글만 */
  article?: { slug: string };
  /** 바깥 링크 (사이트, GitHub) */
  links: readonly ProjectLink[];
}

interface ProjectSource {
  slug: string;
  title: string;
  period: ProjectPeriod;
  timelineId: string;
  role?: string;
  intro?: string;
  links: readonly ProjectLink[];
  order?: number;
  hasArticle: boolean;
  draft: boolean;
}

/**
 * 프로젝트란 카드: content/projects의 프로젝트 하나가 카드 하나 (본문 없는 프로젝트도 카드는 있다).
 * 경력 타임라인은 카드 위 회사 이름과 묶음 순서에만 쓴다.
 * 순서는 묶음 순(회사는 timeline 순서, 사이드 프로젝트는 마지막), 묶음 안에서는 frontmatter order를 정한 카드가 그 순서대로 먼저,
 * 나머지는 최근 시작한 것부터, 같은 달이면 진행 중인 것이 먼저, 그다음 slug 순서.
 * 초안 글은 showDrafts일 때만 카드가 글로 이어진다 (카드 자체는 늘 보인다)
 */
export function buildProjectCards(
  timeline: readonly TimelineItem[],
  projects: readonly ProjectSource[],
  { showDrafts }: { showDrafts: boolean },
): ProjectCard[] {
  const items = new Map(timeline.map((item) => [item.id, item]));
  const companies = timeline.filter((item) => item.lane === 'company');
  const groupRank = new Map(companies.map((item, index) => [item.id, index]));

  const orders = new Map(
    projects.map((project) => [project.slug, project.order ?? Infinity]),
  );
  const cards = projects.map((project): ProjectCard => {
    const item = items.get(project.timelineId);
    const isCompany = item?.lane === 'company';
    const showArticle = project.hasArticle && (showDrafts || !project.draft);
    return {
      key: project.slug,
      group: isCompany ? item.id : SIDE_GROUP,
      owner: isCompany ? item.name : '사이드 프로젝트',
      name: project.title,
      period: project.period,
      ...(isCompany
        ? project.role && { role: project.role }
        : project.intro && { intro: project.intro }),
      ...(showArticle && { article: { slug: project.slug } }),
      links: project.links,
    };
  });

  const rankOf = (card: ProjectCard) =>
    groupRank.get(card.group) ?? groupRank.size;
  return cards.sort(
    (a, b) =>
      rankOf(a) - rankOf(b) ||
      compareOrder(orders.get(a.key), orders.get(b.key)) ||
      b.period.start.localeCompare(a.period.start) ||
      Number(b.period.end === undefined) - Number(a.period.end === undefined) ||
      a.key.localeCompare(b.key),
  );
}

/** 순서를 정한 카드끼리는 order 순, 정하지 않은 카드(Infinity)는 뒤에 모아 둔다 (Infinity - Infinity가 NaN이 되지 않게) */
function compareOrder(a = Infinity, b = Infinity): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}
