'use client';

import type { MouseEvent } from 'react';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden/VisuallyHidden';
import styles from './DecisionLink.module.css';

interface DecisionLinkProps {
  /** 이어 줄 기술적 의사결정 제목의 id (`### 제목 \{#id}`) */
  to: string;
  children: React.ReactNode;
}

/**
 * 주요 업무 안에서 기술적 의사결정으로 이어지는 구절. 형광펜처럼 옅은 바탕으로 표시하고, 누르면 그 의사결정 제목으로 내려간다.
 * 링크(포인트색 글자), 강조(굵기), 여백 메모(점선 밑줄)와 겹치지 않게 바탕색으로만 나타낸다.
 * 주소의 #id를 바꾸면 기록이 쌓여 뒤로 가기가 모달을 닫지 않고 위로만 올라가므로, 주소는 두고 스크롤과 포커스만 옮긴다
 */
export function DecisionLink({ to, children }: DecisionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(to);
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    // 같은 제목을 다시 눌러도 깜빡이도록 표시를 지웠다가 다음 프레임에 다시 붙인다
    target.removeAttribute('data-arrived');
    requestAnimationFrame(() => {
      target.setAttribute('data-arrived', '');
    });
  };

  return (
    <a href={`#${to}`} className={styles.root} onClick={handleClick}>
      {children}
      <VisuallyHidden> (기술적 의사결정으로 이동)</VisuallyHidden>
    </a>
  );
}
