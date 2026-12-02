import { Heading } from '@/components/ui/Heading/Heading';
import { Text } from '@/components/ui/Text/Text';
import { formatDuration, formatPeriod } from '@/lib/format/period';
import { filled, isTodo } from '@/lib/resume';
import type { TimelineEntry } from '@/lib/resume/timeline';
import {
  DevPlaceholder,
  shouldRenderSlot,
} from '../../../../../../_shared/DevPlaceholder/DevPlaceholder';
import { LinkChips } from '../../../../../../_shared/LinkChips/LinkChips';
import { PLACEHOLDER_SOURCE } from '../../../../_lib/career';
import styles from './CompanyItem.module.css';

/**
 * 회사 레인 항목: 회사 이름 | 기간과 괄호 안 근속 기간(같은 줄 오른쪽 끝), 그 아래 역할 │ 분류(같은 글자), 성과.
 * 가운뎃점 없이 자리와 글자 크기·색으로 나누고, 성과만 목록 기호로 묶는다. 바깥 링크(서비스 사이트)는 성과 아래 칩으로 둔다.
 * 회사의 글은 프로젝트란에서 보여 준다
 */
/** 오늘의 YYYY-MM. 재직 중인 회사의 근속 기간은 빌드한 달까지 센다 */
function thisMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

export function CompanyItem({ entry }: { entry: TimelineEntry }) {
  const { item } = entry;
  const achievements = item.lane === 'company' ? item.achievements : [];
  const role = filled(item.role);
  const category = filled(item.summary);

  return (
    <div className={styles.company}>
      <div className={styles.head}>
        <Heading level={3} variant="headingSm">
          {item.name}
        </Heading>
        {isTodo(item.period.start) ? (
          <DevPlaceholder>기간</DevPlaceholder>
        ) : (
          <span className={styles.period}>
            <Text as="span" variant="monoSm" tone="secondary">
              {formatPeriod(item.period, '재직 중')}
            </Text>
            {!isTodo(item.period.end) && (
              <Text as="span" variant="caption" tone="tertiary">
                ({formatDuration(item.period, thisMonth())})
              </Text>
            )}
          </span>
        )}
      </div>
      <div className={styles.meta}>
        <div className={styles.metaItems}>
          {shouldRenderSlot(Boolean(role)) && (
            <span className={styles.metaItem}>
              <Text as="span" variant="labelMd" tone="secondary">
                {role ?? <DevPlaceholder>역할</DevPlaceholder>}
              </Text>
            </span>
          )}
          {shouldRenderSlot(Boolean(category)) && (
            <span className={styles.metaItem}>
              <Text as="span" variant="labelMd" tone="secondary">
                {category ?? <DevPlaceholder>회사 분류</DevPlaceholder>}
              </Text>
            </span>
          )}
        </div>
      </div>
      {achievements.length > 0 ? (
        <ul className={styles.achievements}>
          {achievements.map((achievement) => (
            <li key={achievement}>
              <Text variant="bodyMd">{achievement}</Text>
            </li>
          ))}
        </ul>
      ) : (
        <DevPlaceholder>성과 요약 ({PLACEHOLDER_SOURCE})</DevPlaceholder>
      )}
      <LinkChips
        links={item.links.map((link) => ({
          label: link.label,
          href: link.url,
        }))}
      />
    </div>
  );
}
