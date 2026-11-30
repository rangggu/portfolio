import { describe, expect, it } from 'vitest';

import { buildTimelineRows } from './timelineRows';
import { TODO, type Period, type TimelineItem } from './types';

function company(id: string, period: Period): { item: TimelineItem } {
  return {
    item: {
      id,
      lane: 'company',
      name: id,
      role: 'r',
      period,
      summary: 's',
      achievements: [],
      links: [],
      official: { company: '(주)회사', department: '개발팀', title: '사원' },
      projects: [],
    },
  };
}

function side(id: string, period: Period): { item: TimelineItem } {
  return {
    item: {
      id,
      lane: 'side',
      name: id,
      role: 'r',
      period,
      summary: 's',
      links: [],
    },
  };
}

const ids = (entries: { item: TimelineItem }[]) =>
  entries.map((entry) => entry.item.id);

const spans = (rows: { startYear: number; endYear: number }[]) =>
  rows.map((row) => [row.startYear, row.endYear]);

describe('buildTimelineRows', () => {
  it('회사 하나가 시작한 해부터 끝난 해까지 한 행을 차지한다', () => {
    const { rows } = buildTimelineRows(
      [company('a', { start: '2023-09', end: '2025-02' })],
      2026,
    );
    expect(spans(rows)).toEqual([[2023, 2025]]);
    expect(ids(rows[0]?.company ?? [])).toEqual(['a']);
  });

  it('진행 중인 회사는 올해까지 이어진다', () => {
    const { rows } = buildTimelineRows(
      [company('a', { start: '2025-03' })],
      2026,
    );
    expect(spans(rows)).toEqual([[2025, 2026]]);
  });

  it('끝이 TODO인 회사는 시작한 해 하나짜리 행이다', () => {
    const { rows } = buildTimelineRows(
      [company('a', { start: '2024-01', end: TODO })],
      2026,
    );
    expect(spans(rows)).toEqual([[2024, 2024]]);
  });

  it('기간이 겹치는 회사는 한 행으로 합친다', () => {
    const { rows } = buildTimelineRows(
      [
        company('a', { start: '2020-01', end: '2022-06' }),
        company('b', { start: '2022-03', end: '2023-12' }),
        company('c', { start: '2024-05', end: '2024-12' }),
      ],
      2026,
    );
    expect(
      rows.map((row) => [row.startYear, row.endYear, ids(row.company)]),
    ).toEqual([
      [2024, 2024, ['c']],
      [2020, 2023, ['b', 'a']],
    ]);
  });

  it('사이드는 시작한 해가 든 회사 행에 놓고, 회사가 없는 해면 그 해 행을 만든다', () => {
    const { rows } = buildTimelineRows(
      [
        company('a', { start: '2023-09', end: '2024-12' }),
        side('in-2024', { start: '2024-10' }),
        side('before', { start: '2023-02', end: '2023-04' }),
        side('alone', { start: '2022-05' }),
      ],
      2026,
    );
    expect(
      rows.map((row) => [row.startYear, row.endYear, ids(row.side)]),
    ).toEqual([
      [2023, 2024, ['in-2024', 'before']],
      [2022, 2022, ['alone']],
    ]);
  });

  it('행 안은 최근 순이고, 같은 해 안에서는 진행 중인 항목이 맨 위에 온다', () => {
    const { rows } = buildTimelineRows(
      [
        side('ongoing', { start: '2026-09' }),
        side('done-later', { start: '2026-11', end: '2026-11' }),
        side('done-earlier', { start: '2026-02', end: '2026-03' }),
      ],
      2026,
    );
    expect(ids(rows[0]?.side ?? [])).toEqual([
      'ongoing',
      'done-later',
      'done-earlier',
    ]);
  });

  it('항목이 없는 해는 행을 만들지 않고, 최근 시작한 행부터 놓는다', () => {
    const { rows } = buildTimelineRows(
      [
        side('b', { start: '2026-01' }),
        company('a', { start: '2023-09', end: '2023-12' }),
      ],
      2026,
    );
    expect(spans(rows)).toEqual([
      [2026, 2026],
      [2023, 2023],
    ]);
  });

  it('시작월이 TODO인 항목은 undated로 모은다', () => {
    const { rows, undated } = buildTimelineRows(
      [company('a', { start: TODO }), side('b', { start: '2024-01' })],
      2026,
    );
    expect(ids(undated)).toEqual(['a']);
    expect(spans(rows)).toEqual([[2024, 2024]]);
  });
});
