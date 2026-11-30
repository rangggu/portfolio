interface Period {
  /** YYYY-MM */
  start: string;
  /** YYYY-MM. 없으면 진행 중 */
  end?: string;
}

/** '2023-09' → '2023.09' */
export function formatYearMonth(yearMonth: string): string {
  return yearMonth.replace('-', '.');
}

/**
 * { start: '2024-03', end: '2024-08' } → '2024.03 ~ 2024.08', end가 없으면 '2024.03 ~ 진행 중'
 * (회사는 ongoing에 '재직 중'을 넘긴다), 시작과 끝이 같은 달이면 '2024.03'
 */
export function formatPeriod(
  { start, end }: Period,
  ongoing = '진행 중',
): string {
  if (end === start) return formatYearMonth(start);
  return `${formatYearMonth(start)} ~ ${end ? formatYearMonth(end) : ongoing}`;
}

/**
 * 기간의 길이: 시작한 달과 끝난 달을 모두 센다 (2023-09 ~ 2024-12 → '1년 4개월').
 * end가 없으면 today(YYYY-MM)까지. 0년이나 0개월은 쓰지 않는다 ('9개월', '2년')
 */
export function formatDuration({ start, end }: Period, today: string): string {
  const toMonths = (yearMonth: string) => {
    const [year = 0, month = 0] = yearMonth.split('-').map(Number);
    return year * 12 + month;
  };
  const months = toMonths(end ?? today) - toMonths(start) + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;

  return [years > 0 && `${years}년`, rest > 0 && `${rest}개월`]
    .filter(Boolean)
    .join(' ');
}
