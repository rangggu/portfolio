import { Heading } from '@/components/ui/Heading/Heading';
import { Text } from '@/components/ui/Text/Text';
import { formatPeriod } from '@/lib/format/period';
import { isTodo } from '@/lib/resume';
import type { TimelineEntry } from '@/lib/resume/timeline';
import { DevPlaceholder } from '../../../../../../_shared/DevPlaceholder/DevPlaceholder';
import { ItemLinks } from './_components/ItemLinks/ItemLinks';
import { ItemSummary } from './_components/ItemSummary/ItemSummary';
import styles from './SideItem.module.css';

/** 이 포트폴리오 항목(content/resume/timeline.ts). 「지금 보는 중」을 붙인다 */
const CURRENT_SITE_TIMELINE_ID = 'portfolio';

/** 사이드 레인 항목: 이름(+ 교육 과정·지금 보는 중)과 기간(한 줄 양 끝, 회사 항목과 같은 구성), 한 줄 설명, 링크 */
export function SideItem({ entry }: { entry: TimelineEntry }) {
  const { item } = entry;

  return (
    <li className={styles.side}>
      <div className={styles.head}>
        <div className={styles.name}>
          <Heading
            level={3}
            variant="labelMd"
            tone={item.dimmed ? 'tertiary' : 'primary'}
          >
            {item.name}
          </Heading>
          {item.dimmed && (
            <Text as="span" variant="caption" tone="tertiary">
              교육 과정
            </Text>
          )}
          {item.id === CURRENT_SITE_TIMELINE_ID && (
            <Text as="span" variant="caption" tone="accent">
              지금 보는 중
            </Text>
          )}
        </div>
        <Text
          as="span"
          variant="monoSm"
          tone={item.dimmed ? 'tertiary' : 'secondary'}
        >
          {isTodo(item.period.start) ? (
            <DevPlaceholder>기간</DevPlaceholder>
          ) : (
            formatPeriod(item.period)
          )}
        </Text>
      </div>
      <ItemSummary item={item} />
      <ItemLinks entry={entry} />
    </li>
  );
}
