import { getAllProjectMeta, SHOW_DRAFTS } from '@/lib/content/projects';
import { RESUME } from '@/lib/resume';
import { buildProjectCards } from '@/lib/resume/projectCards';
import { FrameHeading } from '../../_shared/FrameHeading/FrameHeading';
import { ProjectCard } from './_components/ProjectCard/ProjectCard';
import styles from './ProjectsFrame.module.css';

interface ProjectsFrameProps {
  headingId: string;
  number: string;
  title: string;
}

/**
 * 프로젝트 프레임: content/projects의 프로젝트마다 카드 하나, 같은 크기 격자로 (product.md 「프로젝트 프레임」).
 * 순서는 회사순(지금 회사 먼저) → 사이드 프로젝트, 묶음 안에서는 최근 시작 순. 초안 글은 개발 서버에서만 링크가 붙는다
 */
export async function ProjectsFrame({
  headingId,
  number,
  title,
}: ProjectsFrameProps) {
  // 카드는 초안이어도 늘 보이고, 초안 글로 이어지는 링크만 개발 서버에서 붙는다
  const projects = await getAllProjectMeta({ includeDrafts: true });
  const cards = buildProjectCards(RESUME.timeline, projects, {
    showDrafts: SHOW_DRAFTS,
  });

  return (
    <div className={styles.root}>
      <FrameHeading number={number} title={title} id={headingId} />
      <ul className={styles.grid}>
        {cards.map((card) => (
          <ProjectCard key={card.key} card={card} />
        ))}
      </ul>
    </div>
  );
}
