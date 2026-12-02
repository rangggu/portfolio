import type { TimelineEntry } from '@/lib/resume/timeline';
import { LinkChips } from '../../../../../../../../_shared/LinkChips/LinkChips';

/** 경력 항목 링크: 바깥 링크(사이트, GitHub)만. 프로젝트 글은 프로젝트란에서 본다 */
export function ItemLinks({ entry }: { entry: TimelineEntry }) {
  return (
    <LinkChips
      links={entry.item.links.map((link) => ({
        label: link.label,
        href: link.url,
      }))}
    />
  );
}
