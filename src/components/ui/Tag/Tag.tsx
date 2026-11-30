import type { HTMLAttributes } from 'react';
import styles from './Tag.module.css';

type TagElement = 'span' | 'li';

export interface TagStyleProps {
  /** solid: 바탕색 칩 (정적 분류), outlined: 테두리 칩 (링크) */
  variant?: 'solid' | 'outlined';
  /** neutral: 일반 분류, accent: 강조할 분류 */
  tone?: 'neutral' | 'accent';
  size?: 'sm' | 'md';
}

interface TagProps extends HTMLAttributes<HTMLElement>, TagStyleProps {
  as?: TagElement;
}

/** 짧은 라벨 칩 (프로젝트 태그, 기술 분류, 상태). 누를 수 없는 정적 요소. 링크 칩은 TagLink */
export function Tag({
  as: Element = 'span',
  variant = 'solid',
  tone = 'neutral',
  size = 'md',
  className,
  ...props
}: TagProps) {
  const rootClassName = className ? `${styles.root} ${className}` : styles.root;

  return (
    <Element
      className={rootClassName}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      {...props}
    />
  );
}
