import { describe, expect, it } from 'vitest';

import { buildProjectCards, SIDE_GROUP } from './projectCards';
import type { CareerProject, TimelineItem } from './types';

const project = (
  slug: string,
  period: CareerProject['period'],
): CareerProject => ({
  name: slug,
  period,
  summary: 's',
  details: ['d'],
  tags: ['t'],
  slug,
});

const timeline: TimelineItem[] = [
  {
    id: 'acme',
    lane: 'company',
    name: '회사',
    role: 'r',
    period: { start: '2024-01' },
    summary: 's',
    achievements: [],
    links: [],
    official: { company: '(주)회사', department: '개발팀', title: '사원' },
    projects: [
      project('old', { start: '2024-01', end: '2024-06' }),
      project('done', { start: '2025-03', end: '2025-05' }),
      project('ongoing', { start: '2025-03' }),
    ],
  },
  {
    id: 'side-a',
    lane: 'side',
    name: '사이드',
    role: 'r',
    period: { start: '2024-10' },
    summary: 's',
    links: [{ label: 'GitHub', url: 'https://github.com/a' }],
  },
  {
    id: 'bootcamp',
    lane: 'side',
    name: '부트캠프',
    role: 'r',
    period: { start: '2023-02', end: '2023-04' },
    summary: 's',
    links: [],
    dimmed: true,
  },
];

describe('buildProjectCards', () => {
  it('회사 프로젝트 전부를 먼저 최근 시작 순으로, 옅게 표시하지 않는 사이드 항목을 그 뒤에 놓는다', () => {
    const cards = buildProjectCards(timeline, []);
    expect(cards.map((card) => card.key)).toEqual([
      'acme/ongoing',
      'acme/done',
      'acme/old',
      'side-a',
    ]);
  });

  it('회사 묶음은 timeline에 적힌 회사 순서를 따른다', () => {
    const [acme, ...rest] = timeline;
    const later = {
      ...acme,
      id: 'later',
      projects: [{ ...project('new', { start: '2026-01' }) }],
    } as TimelineItem;
    const cards = buildProjectCards([acme as TimelineItem, later, ...rest], []);
    expect(cards.map((card) => card.group)).toEqual([
      'acme',
      'acme',
      'acme',
      'later',
      SIDE_GROUP,
    ]);
  });

  it('회사 카드는 slug로, 사이드 카드는 timelineId로 글을 찾고, 없으면 글 없이 둔다', () => {
    const cards = buildProjectCards(timeline, [
      { slug: 'done', timelineId: 'acme' },
      { slug: 'side-article', timelineId: 'side-a' },
    ]);
    const bySlug = Object.fromEntries(cards.map((card) => [card.key, card]));
    expect(bySlug['acme/done']?.article).toEqual({ slug: 'done' });
    expect(bySlug['acme/old']?.article).toBeUndefined();
    expect(bySlug['side-a']?.article?.slug).toBe('side-article');
    expect(bySlug['side-a']?.links).toHaveLength(1);
  });
});
