import { Link } from '@/components/ui/Link/Link';
import type { TimelineEntry } from '@/lib/resume/timeline';
import styles from './ItemLinks.module.css';

/** 사이드 항목 링크: 연결된 글과 바깥 링크를 같은 테두리 칩으로. 본문 링크처럼 포인트색을 쓰지 않는다 */
export function ItemLinks({ entry }: { entry: TimelineEntry }) {
  const { item, projects } = entry;
  if (item.links.length === 0 && projects.length === 0) return null;

  return (
    <ul className={styles.links}>
      {projects.map((project) => (
        <li key={project.slug}>
          <Link
            href={`/projects/${project.slug}`}
            variant="plain"
            className={styles.link}
          >
            프로젝트 글<span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
      {item.links.map((link) => (
        <li key={link.url}>
          <Link href={link.url} variant="plain" className={styles.link}>
            {link.label}
            <span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
