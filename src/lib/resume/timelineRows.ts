import type { TimelineItem } from './types';
import { isTodo } from './validate';

/** 타임라인 한 행. 회사 재직 구간(겹치는 회사는 하나로 합친다) 또는 회사가 없는 해 하나 */
export interface TimelineRow<E> {
  startYear: number;
  /** 한 해짜리 행이면 startYear와 같다 */
  endYear: number;
  company: E[];
  side: E[];
}

export interface TimelineRows<E> {
  rows: TimelineRow<E>[];
  /** 시작월이 아직 TODO라 행에 넣지 못한 항목 */
  undated: E[];
}

function toYear(yearMonth: string): number {
  return Number(yearMonth.slice(0, 4));
}

/** 회사 항목이 이어지는 마지막 해. 진행 중이면 올해, 끝이 TODO면 시작한 해 */
function getEndYear(item: TimelineItem, currentYear: number): number {
  const { start, end } = item.period;
  if (end === undefined) return Math.max(toYear(start), currentYear);
  if (isTodo(end)) return toYear(start);
  return toYear(end);
}

/**
 * 경력 타임라인을 행으로 묶는다 (두 갈래 타임라인).
 * 회사 하나가 재직한 해들을 한 행으로 차지하고(기간이 겹치는 회사는 같은 행), 사이드는 시작한 해가 든 행에 놓는다.
 * 회사가 없는 해에 시작한 사이드는 그 해 하나짜리 행이 된다. 항목이 없는 해는 행을 만들지 않는다.
 * 회사 내용이 한 행에 모여 있어 해마다 회사 칸이 비거나 막대가 끊기지 않는다.
 * 행과 행 안 항목은 최근 순이다.
 */
export function buildTimelineRows<E extends { item: TimelineItem }>(
  entries: readonly E[],
  currentYear: number,
): TimelineRows<E> {
  const undated: E[] = [];

  // 오래된 순으로 쌓아 재직 구간을 합친 뒤 마지막에 통째로 뒤집는다 (같은 달이면 원래 순서의 반대).
  // 같은 해 안에서는 진행 중인 항목을 끝난 항목 뒤에 쌓아, 뒤집으면 지금 하는 일이 맨 위에 온다
  const ongoingLast = (item: TimelineItem) =>
    item.period.end === undefined ? 1 : 0;
  const dated = entries
    .filter((entry) => {
      if (!isTodo(entry.item.period.start)) return true;
      undated.push(entry);
      return false;
    })
    .sort(
      (a, b) =>
        toYear(a.item.period.start) - toYear(b.item.period.start) ||
        ongoingLast(a.item) - ongoingLast(b.item) ||
        a.item.period.start.localeCompare(b.item.period.start),
    );

  const rows: TimelineRow<E>[] = [];
  for (const entry of dated) {
    if (entry.item.lane !== 'company') continue;
    const startYear = toYear(entry.item.period.start);
    const endYear = getEndYear(entry.item, currentYear);
    const last = rows.at(-1);
    if (last && startYear <= last.endYear) {
      last.company.push(entry);
      last.endYear = Math.max(last.endYear, endYear);
    } else {
      rows.push({ startYear, endYear, company: [entry], side: [] });
    }
  }

  for (const entry of dated) {
    if (entry.item.lane !== 'side') continue;
    const year = toYear(entry.item.period.start);
    let row = rows.find((r) => r.startYear <= year && year <= r.endYear);
    if (!row) {
      row = { startYear: year, endYear: year, company: [], side: [] };
      rows.push(row);
    }
    row.side.push(entry);
  }

  // 최근 순: 지금 회사가 맨 위, 행 안에서도 최근 시작한 항목이 위
  rows.sort((a, b) => b.startYear - a.startYear);
  for (const row of rows) {
    row.company.reverse();
    row.side.reverse();
  }
  return { rows, undated };
}
