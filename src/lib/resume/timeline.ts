import {
  getAllProjectMeta,
  SHOW_DRAFTS,
  type ContentOptions,
  type ProjectMeta,
} from '@/lib/content/projects';

import { RESUME } from './index';
import type { TimelineItem } from './types';
import { validateCareerProjectSlugs } from './validate';

export interface TimelineEntry {
  item: TimelineItem;
  /** 이 항목에 연결된 프로젝트 글 (글 frontmatter의 timelineId 기준, 본문이 있는 글만). 프로덕션에서는 초안이 빠진다 */
  projects: ProjectMeta[];
}

/**
 * 경력 타임라인 + 항목별 프로젝트 글. 한 항목에 글이 여러 개 연결될 수 있다.
 * 회사 프로젝트의 slug가 가리키는 글도 여기서 검사한다 (초안 포함, 틀리면 빌드 실패)
 */
export async function getTimelineEntries(
  options: ContentOptions & { timeline?: readonly TimelineItem[] } = {},
): Promise<TimelineEntry[]> {
  const {
    timeline = RESUME.timeline,
    includeDrafts = SHOW_DRAFTS,
    ...contentOptions
  } = options;
  const all = await getAllProjectMeta({
    ...contentOptions,
    includeDrafts: true,
  });
  validateCareerProjectSlugs(timeline, all);
  const projects = all.filter(
    (project) => project.hasArticle && (includeDrafts || !project.draft),
  );
  return timeline.map((item) => ({
    item,
    projects: projects.filter((project) => project.timelineId === item.id),
  }));
}
