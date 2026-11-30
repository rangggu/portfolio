import { getAllProjectMeta } from '@/lib/content/projects';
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
 * 프로젝트 프레임: 회사 프로젝트 전부와 사이드 프로젝트를 같은 크기 카드 격자로 (product.md 「프로젝트 프레임」).
 * 순서는 회사순(지금 회사 먼저) → 사이드 프로젝트, 묶음 안에서는 최근 시작 순. 초안 글은 개발 서버에서만 링크가 붙는다
 */
export async function ProjectsFrame({
  headingId,
  number,
  title,
}: ProjectsFrameProps) {
  const cards = buildProjectCards(RESUME.timeline, await getAllProjectMeta());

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
