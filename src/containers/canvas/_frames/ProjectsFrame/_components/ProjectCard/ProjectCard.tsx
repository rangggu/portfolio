import { Heading } from '@/components/ui/Heading/Heading';
import { Link } from '@/components/ui/Link/Link';
import { Text } from '@/components/ui/Text/Text';
import { formatPeriod } from '@/lib/format/period';
import type { ProjectCard as Card } from '@/lib/resume/projectCards';
import { LinkChips } from '../../../../_shared/LinkChips/LinkChips';
import styles from './ProjectCard.module.css';

/**
 * 프로젝트 카드: 회사(또는 사이드 프로젝트)와 기간, 이름, 그리고 이름 아래 한 문장(회사 카드는 역할, 사이드 카드는 소개). 한 가지뿐이라 라벨은 두지 않는다.
 * 카드 전체가 대표 링크(글, 없으면 첫 바깥 링크)다. 글이 있으면 바깥 링크는 글 머리에서 보여 주고 카드에는 두지 않는다.
 * 글이 없으면 첫 바깥 링크를 뺀 나머지를 아래 칩으로 둔다.
 * 이름 링크가 카드 전체를 덮어(::after) 링크 안에 링크가 들어가지 않는다
 */
export function ProjectCard({ card }: { card: Card }) {
  const [firstLink, ...restLinks] = card.links;
  const href = card.article ? `/projects/${card.article.slug}` : firstLink?.url;
  const chips = (card.article ? [] : restLinks).map((link) => ({
    label: link.label,
    href: link.url,
  }));

  return (
    <li className={styles.card} data-linked={href ? '' : undefined}>
      <div className={styles.meta}>
        <Text as="span" variant="caption" tone="tertiary">
          {card.owner}
        </Text>
        <Text as="span" variant="monoSm" tone="tertiary">
          {formatPeriod(card.period)}
        </Text>
      </div>
      <Heading level={3} variant="headingSm" className={styles.name}>
        {href ? (
          <Link href={href} variant="plain" className={styles.cardLink}>
            {card.name}
          </Link>
        ) : (
          card.name
        )}
      </Heading>
      {(card.role || card.intro) && (
        <Text variant="bodySm" tone="secondary">
          {card.role ?? card.intro}
        </Text>
      )}
      {(chips.length > 0 || href) && (
        <div className={styles.footer}>
          <div className={styles.chips}>
            <LinkChips links={chips} />
          </div>
          {href && (
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          )}
        </div>
      )}
    </li>
  );
}
