import Image from 'next/image';

import type { CoverLayout } from '@/lib/content/frontmatter';
import styles from './Cover.module.css';

interface CoverProps {
  /** public 아래 이미지 경로 (글 frontmatter의 thumbnail) */
  src: string;
  /** 다크 테마일 때 대신 보일 이미지 (결과물에 다크 모드가 있을 때). 두 장을 함께 그리고 테마에 따라 CSS로 하나만 보인다 */
  darkSrc?: string;
  /** 모달: 본문 안쪽 여백을 넘어 모달 위쪽과 좌우 끝까지 채운다 (제목 바가 그 위에 뜬다) */
  bleed?: boolean;
  /** framed: 번진 배경 위 가운데 그림. full: 그림이 커버 폭을 채운다 (번진 배경 없음). 기본값 framed */
  layout?: CoverLayout;
}

/**
 * 글 맨 위 커버: 같은 이미지를 크게 번지게 깔고 그 위에 선명한 이미지를 올린 뒤, 아래로 갈수록 페이지 바탕으로 사라진다.
 * 꾸밈이라 보조기기에서는 숨긴다 (같은 화면은 본문 그림에 설명과 함께 있다)
 */
export function Cover({ src, darkSrc, bleed, layout = 'framed' }: CoverProps) {
  const full = layout === 'full';
  // 테마는 클라이언트에서 정해지므로 서버에서 고르지 않고 두 장을 함께 그린다
  const variants = darkSrc
    ? [
        { src, variant: 'light' },
        { src: darkSrc, variant: 'dark' },
      ]
    : [{ src, variant: undefined }];
  // full은 그림이 곧 배경이라 번진 배경을 깔지 않는다. 모달의 제목 바 밑도 모달 바탕 그대로 둔다
  const backdrop = !full;

  return (
    <div
      className={styles.root}
      aria-hidden="true"
      data-prose-wide=""
      data-bleed={bleed || undefined}
      data-layout={layout}
    >
      {backdrop &&
        variants.map((item) => (
          <Image
            key={item.src}
            src={item.src}
            alt=""
            fill
            sizes="(width >= 768px) 1040px, 100vw"
            className={styles.backdrop}
            data-cover-variant={item.variant}
            priority
          />
        ))}
      <div className={styles.front}>
        {variants.map((item) => (
          <Image
            key={item.src}
            src={item.src}
            alt=""
            fill
            sizes={
              full
                ? '(width >= 768px) 1040px, 100vw'
                : '(width >= 768px) 480px, 80vw'
            }
            className={styles.image}
            data-cover-variant={item.variant}
            priority
          />
        ))}
      </div>
    </div>
  );
}
