import type { TimelineEntry } from '@/lib/resume/timeline';
import type { TimelineRow } from '@/lib/resume/timelineRows';
import { LANE_LABEL } from '../../_lib/career';
import { CompanyItem } from './_components/CompanyItem/CompanyItem';
import { SideItem } from './_components/SideItem/SideItem';
import styles from './YearRow.module.css';

interface YearRowProps {
  label: React.ReactNode;
  row: Pick<TimelineRow<TimelineEntry>, 'company' | 'side'>;
}

/**
 * 타임라인 행 하나: 연도 | 회사 칸 | 사이드 칸. 칸마다 레인 이름이 붙은 그룹이라 한 열로 접혀도 레인이 구분된다.
 * 행은 회사 재직 구간 하나라 회사 칸의 막대가 행 안에서 끊기지 않는다
 */
export function YearRow({ label, row }: YearRowProps) {
  const hasCompany = row.company.length > 0;

  return (
    <li className={styles.row}>
      <div className={styles.year}>{label}</div>
      <div
        className={styles.cell}
        data-lane="company"
        data-empty={!hasCompany || undefined}
        role={hasCompany ? 'group' : undefined}
        aria-label={hasCompany ? LANE_LABEL.company : undefined}
      >
        {hasCompany && (
          <>
            <span className={styles.marker} aria-hidden="true" />
            <div className={styles.cellBody}>
              {row.company.map((entry) => (
                <CompanyItem key={entry.item.id} entry={entry} />
              ))}
            </div>
          </>
        )}
      </div>
      <div
        className={styles.cell}
        data-lane="side"
        data-empty={row.side.length === 0 || undefined}
        role={row.side.length > 0 ? 'group' : undefined}
        aria-label={row.side.length > 0 ? LANE_LABEL.side : undefined}
      >
        <span className={styles.marker} aria-hidden="true" />
        {row.side.length > 0 && (
          <ul className={styles.cellBody}>
            {row.side.map((entry) => (
              <SideItem key={entry.item.id} entry={entry} />
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
