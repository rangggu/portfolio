import { TagLink } from '@/components/ui/Tag/TagLink';
import styles from './LinkChips.module.css';

export interface LinkChip {
  label: string;
  href: string;
}

/** 글·바깥 링크를 같은 outlined 칩에 → 하나로 (경력 사이드 항목, 프로젝트 카드). 본문 링크처럼 포인트색을 쓰지 않는다 */
export function LinkChips({ links }: { links: readonly LinkChip[] }) {
  if (links.length === 0) return null;

  return (
    <ul className={styles.links}>
      {links.map((link) => (
        <li key={link.href}>
          <TagLink href={link.href}>
            {link.label}
            <span aria-hidden="true">→</span>
          </TagLink>
        </li>
      ))}
    </ul>
  );
}
