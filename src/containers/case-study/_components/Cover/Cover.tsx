import Image from 'next/image';

import type { CoverLayout } from '@/lib/content/frontmatter';
import styles from './Cover.module.css';

interface CoverProps {
  /** public 아래 이미지 경로 (글 frontmatter의 thumbnail) */
  src: string;
  /** 모달: 본문 안쪽 여백을 넘어 모달 위쪽과 좌우 끝까지 채운다 (제목 바가 그 위에 뜬다) */
  bleed?: boolean;
  /** framed: 번진 배경 위 가운데 그림. full: 그림이 커버 폭을 채운다 (번진 배경 없음). 기본값 framed */
  layout?: CoverLayout;
}

/**
 * 글 맨 위 커버: 같은 이미지를 크게 번지게 깔고 그 위에 선명한 이미지를 올린 뒤, 아래로 갈수록 페이지 바탕으로 사라진다.
 * 꾸밈이라 보조기기에서는 숨긴다 (같은 화면은 본문 그림에 설명과 함께 있다)
 */
export function Cover({ src, bleed, layout = 'framed' }: CoverProps) {
  const full = layout === 'full';
  // full은 그림이 곧 배경이라 번진 배경이 필요 없다. 모달만 투명한 제목 바 밑을 채우려고 깐다
  const backdrop = !full || bleed;

  return (
    <div
      className={styles.root}
      aria-hidden="true"
      data-prose-wide=""
      data-bleed={bleed || undefined}
      data-layout={layout}
    >
      {backdrop && (
        <Image
          src={src}
          alt=""
          fill
          sizes="(width >= 768px) 1040px, 100vw"
          className={styles.backdrop}
          priority
        />
      )}
      <div className={styles.front}>
        <Image
          src={src}
          alt=""
          fill
          sizes={
            full
              ? '(width >= 768px) 1040px, 100vw'
              : '(width >= 768px) 480px, 80vw'
          }
          className={styles.image}
          priority
        />
      </div>
    </div>
  );
}
