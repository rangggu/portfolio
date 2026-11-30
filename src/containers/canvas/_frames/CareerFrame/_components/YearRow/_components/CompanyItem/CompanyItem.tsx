import { Heading } from '@/components/ui/Heading/Heading';
import { Text } from '@/components/ui/Text/Text';
import { formatPeriod } from '@/lib/format/period';
import { filled, isTodo } from '@/lib/resume';
import type { TimelineEntry } from '@/lib/resume/timeline';
import {
  DevPlaceholder,
  shouldRenderSlot,
} from '../../../../../../_shared/DevPlaceholder/DevPlaceholder';
import { PLACEHOLDER_SOURCE } from '../../../../_lib/career';
import styles from './CompanyItem.module.css';

/**
 * 회사 레인 항목: 회사 이름과 분류(옆에 작게), 기간(같은 줄 오른쪽 끝) · 역할 · 성과.
 * 가운뎃점 없이 자리와 글자 크기·색으로 나누고, 성과만 목록 기호로 묶는다. 회사의 글은 프로젝트란에서 보여 준다
 */
export function CompanyItem({ entry }: { entry: TimelineEntry }) {
  const { item } = entry;
  const achievements = item.lane === 'company' ? item.achievements : [];
  const role = filled(item.role);
  const category = filled(item.summary);

  return (
    <div className={styles.company}>
      <div className={styles.head}>
        <div className={styles.name}>
          <Heading level={3} variant="headingSm">
            {item.name}
          </Heading>
          {shouldRenderSlot(Boolean(category)) && (
            <Text as="span" variant="bodySm" tone="tertiary">
              {category ?? <DevPlaceholder>회사 분류</DevPlaceholder>}
            </Text>
          )}
        </div>
        <Text as="span" variant="monoSm" tone="secondary">
          {isTodo(item.period.start) ? (
            <DevPlaceholder>기간</DevPlaceholder>
          ) : (
            formatPeriod(item.period, '재직 중')
          )}
        </Text>
      </div>
      {shouldRenderSlot(Boolean(role)) && (
        <Text variant="labelMd" tone="secondary">
          {role ?? <DevPlaceholder>역할</DevPlaceholder>}
        </Text>
      )}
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
    </div>
  );
}
