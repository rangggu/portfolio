import type { TimelineEntry } from '@/lib/resume/timeline';
import { LinkChips } from '../../../../../../../../_shared/LinkChips/LinkChips';

/** 사이드 항목 링크: 연결된 글(「프로젝트 글」)과 바깥 링크 */
export function ItemLinks({ entry }: { entry: TimelineEntry }) {
  return (
    <LinkChips
      links={[
        ...entry.projects.map((project) => ({
          label: '프로젝트 글',
          href: `/projects/${project.slug}`,
        })),
        ...entry.item.links.map((link) => ({
          label: link.label,
          href: link.url,
        })),
      ]}
    />
  );
}
