import Image from 'next/image';
import styles from './Figure.module.css';

interface FigureImage {
  /** public 아래 경로. 예: /projects/embed-sdk/welcome-modal.png */
  src: string;
  alt: string;
  /** 화면에 그릴 크기(px). 2배 이미지면 원본의 절반 */
  width: number;
  height: number;
  /** false면 그림자 없이 (바탕이 붙은 작은 조각처럼 그림자가 어색할 때) */
  elevated?: boolean;
}

interface FigureProps {
  /** 한 그림 상자에 놓을 화면들 */
  images: readonly FigureImage[];
  /** row면 넓은 곳에서 화면을 나란히 놓는다 (이어지는 흐름을 한눈에, 세로 길이를 줄일 때). 좁으면 위에서 아래로 */
  layout?: 'stack' | 'row';
  /** 그림 아래 짧은 설명 (여러 장이면 한 번만) */
  caption?: string;
}

/**
 * 글 안의 화면 그림. 흰 바탕 상자 가운데에 화면을 위에서 아래로(또는 나란히) 놓고, 아래에 설명을 한 번 단다.
 * 이어지는 화면은 상자 하나로 묶어 글과 그림이 번갈아 끊기지 않게 한다. 이미지는 글 폭보다 크면 줄어든다
 */
export function Figure({ images, caption, layout = 'stack' }: FigureProps) {
  return (
    <figure className={styles.root}>
      <div className={styles.frame} data-layout={layout}>
        {images.map(({ src, alt, width, height, elevated = true }) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={`(width >= 768px) ${width}px, 100vw`}
            className={styles.image}
            data-elevated={elevated || undefined}
          />
        ))}
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
