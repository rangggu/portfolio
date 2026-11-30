import { isTodo } from './validate';
import type { Period, ResumeLink, TimelineItem } from './types';

/** 사이드 프로젝트 묶음의 id (회사 묶음은 회사 timeline id). 정렬에 쓴다 */
export const SIDE_GROUP = 'side';

export interface ProjectCard {
  key: string;
  /** 묶음: 회사 timeline id 또는 SIDE_GROUP */
  group: string;
  /** 카드 위 작은 글자: 회사 이름 또는 「사이드 프로젝트」 */
  owner: string;
  name: string;
  period: Period;
  summary: string;
  /** 보여 줄 수 있는 글 (초안은 넘겨받은 목록에 있을 때만) */
  article?: { slug: string };
  /** 바깥 링크 (사이드 프로젝트의 사이트·GitHub) */
  links: readonly ResumeLink[];
}

interface ArticleRef {
  slug: string;
  timelineId: string;
}

/**
 * 프로젝트란 카드: 회사 프로젝트 전부 + 사이드 프로젝트(옅게 표시하는 부트캠프 시기 제외).
 * 순서는 묶음 순(회사는 timeline 순서, 사이드 프로젝트는 마지막), 묶음 안에서는 최근 시작한 것부터,
 * 같은 달이면 진행 중인 것이 먼저, 그다음 데이터 순서.
 * 회사 카드의 글은 프로젝트 slug로, 사이드 카드의 글은 그 항목을 timelineId로 가리키는 첫 글로 찾는다
 */
export function buildProjectCards(
  timeline: readonly TimelineItem[],
  articles: readonly ArticleRef[],
): ProjectCard[] {
  const toArticle = (article: ArticleRef | undefined) =>
    article && { slug: article.slug };

  const cards = timeline.flatMap((item): ProjectCard[] => {
    if (item.lane === 'company') {
      return item.projects.map((project) => ({
        key: `${item.id}/${project.slug}`,
        group: item.id,
        owner: item.name,
        name: project.name,
        period: project.period,
        summary: project.summary,
        article: toArticle(
          articles.find((article) => article.slug === project.slug),
        ),
        links: [],
      }));
    }
    if (item.dimmed) return [];
    return [
      {
        key: item.id,
        group: SIDE_GROUP,
        owner: '사이드 프로젝트',
        name: item.name,
        period: item.period,
        summary: item.summary,
        article: toArticle(
          articles.find((article) => article.timelineId === item.id),
        ),
        links: item.links,
      },
    ];
  });

  const groupRank = new Map(
    timeline
      .filter((item) => item.lane === 'company')
      .map((item, index) => [item.id, index]),
  );
  const rankOf = (card: ProjectCard) =>
    groupRank.get(card.group) ?? groupRank.size;
  const startOf = (card: ProjectCard) =>
    isTodo(card.period.start) ? '' : card.period.start;
  return cards
    .map((card, index) => ({ card, index }))
    .sort(
      (a, b) =>
        rankOf(a.card) - rankOf(b.card) ||
        startOf(b.card).localeCompare(startOf(a.card)) ||
        Number(b.card.period.end === undefined) -
          Number(a.card.period.end === undefined) ||
        a.index - b.index,
    )
    .map(({ card }) => card);
}
