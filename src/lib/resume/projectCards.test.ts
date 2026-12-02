import { describe, expect, it } from 'vitest';

import { buildProjectCards, SIDE_GROUP } from './projectCards';
import type { TimelineItem } from './types';

const company = (id: string, name: string): TimelineItem => ({
  id,
  lane: 'company',
  name,
  role: 'r',
  period: { start: '2020-01' },
  summary: 's',
  achievements: [],
  links: [],
  official: { company: '(주)회사', department: '개발팀', title: '사원' },
});

const timeline: TimelineItem[] = [
  company('acme', '에이크미'),
  company('beta', '베타'),
  {
    id: 'side-a',
    lane: 'side',
    name: '사이드',
    role: 'r',
    period: { start: '2024-10' },
    summary: 's',
    links: [],
  },
];

const project = (
  slug: string,
  timelineId: string,
  period: { start: string; end?: string },
  extra: Partial<{
    role: string;
    intro: string;
    hasArticle: boolean;
    draft: boolean;
    order: number;
    links: { label: string; url: string }[];
  }> = {},
) => ({
  slug,
  title: slug,
  timelineId,
  period,
  links: [],
  hasArticle: true,
  draft: false,
  ...extra,
});

const keys = (cards: { key: string }[]) => cards.map((card) => card.key);

describe('buildProjectCards', () => {
  it('회사 묶음(타임라인 순서) → 사이드 순서, 묶음 안은 최근 시작 순이고 같은 달이면 진행 중이 먼저다', () => {
    const cards = buildProjectCards(
      timeline,
      [
        project('side', 'side-a', { start: '2026-01' }),
        project('beta-1', 'beta', { start: '2026-02' }),
        project('acme-old', 'acme', { start: '2024-01', end: '2024-06' }),
        project('acme-done', 'acme', { start: '2025-03', end: '2025-05' }),
        project('acme-ongoing', 'acme', { start: '2025-03' }),
      ],
      { showDrafts: false },
    );
    expect(keys(cards)).toEqual([
      'acme-ongoing',
      'acme-done',
      'acme-old',
      'beta-1',
      'side',
    ]);
    expect(cards.at(-1)?.group).toBe(SIDE_GROUP);
  });

  it('묶음 안에서 order를 정한 카드가 그 순서대로 먼저 오고, 나머지는 최근 시작 순으로 뒤에 온다', () => {
    const cards = buildProjectCards(
      timeline,
      [
        project('newest', 'acme', { start: '2026-06' }),
        project('second', 'acme', { start: '2025-01' }, { order: 2 }),
        project('first', 'acme', { start: '2024-01' }, { order: 1 }),
        project('older', 'acme', { start: '2025-06' }),
        project('side', 'side-a', { start: '2026-01' }, { order: 1 }),
      ],
      { showDrafts: false },
    );
    expect(keys(cards)).toEqual(['first', 'second', 'newest', 'older', 'side']);
  });

  it('회사 카드는 회사 이름과 역할, 사이드 카드는 「사이드 프로젝트」와 소개를 보여 준다', () => {
    const [acme, side] = buildProjectCards(
      timeline,
      [
        project(
          'acme-1',
          'acme',
          { start: '2025-01' },
          { role: '역할', intro: '회사 카드에는 쓰지 않는 소개' },
        ),
        project(
          'side',
          'side-a',
          { start: '2024-01' },
          { role: '사이드 카드에는 쓰지 않는 역할', intro: '소개' },
        ),
      ],
      { showDrafts: false },
    );
    expect(acme).toMatchObject({ owner: '에이크미', role: '역할' });
    expect(acme?.intro).toBeUndefined();
    expect(side).toMatchObject({ owner: '사이드 프로젝트', intro: '소개' });
    expect(side?.role).toBeUndefined();
  });

  it('본문이 있는 글만 카드가 글로 이어지고, 초안 글은 showDrafts일 때만 이어진다', () => {
    const projects = [
      project('published', 'acme', { start: '2025-03' }),
      project('draft', 'acme', { start: '2025-02' }, { draft: true }),
      project(
        'card-only',
        'side-a',
        { start: '2024-01' },
        { hasArticle: false },
      ),
    ];
    const hidden = buildProjectCards(timeline, projects, { showDrafts: false });
    expect(hidden.map((card) => card.article?.slug)).toEqual([
      'published',
      undefined,
      undefined,
    ]);
    const shown = buildProjectCards(timeline, projects, { showDrafts: true });
    expect(shown.map((card) => card.article?.slug)).toEqual([
      'published',
      'draft',
      undefined,
    ]);
  });
});
