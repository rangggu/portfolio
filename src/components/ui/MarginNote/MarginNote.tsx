'use client';

import { Icon } from '../Icon/Icon';
import { useMarginNote } from './MarginNoteContext';

import styles from './MarginNote.module.css';

interface MarginNoteProps {
  /** MarginNoteAnchor의 note와 같은 값 */
  id: string;
  /**
   * 연결 텍스트 없이 블록(그림, 코드) 전체에 붙는 메모. 좁은 프레임에서도 접지 않고 블록 바로 아래에 늘 보인다
   */
  standalone?: boolean;
  /**
   * 문단 전체가 아니라 연결 텍스트(또는 메모 자신)에 마우스를 올리거나 focus했을 때만 강조하고 연결선을 잇는다.
   * 문단이 길거나 목록처럼 여러 항목을 묶어서, 어느 구절의 메모인지 분명히 해야 할 때 쓴다
   */
  anchorOnly?: boolean;
  children: React.ReactNode;
}

/**
 * 여백 메모 내용. 넓은 프레임에서는 본문 오른쪽, 좁은 프레임에서는 펼쳤을 때만 문단 아래에 보인다
 * (standalone이면 좁은 프레임에서도 늘 보인다)
 */
export function MarginNote({
  id,
  standalone,
  anchorOnly,
  children,
}: MarginNoteProps) {
  const { getNoteId, isOpen, activeId, setActiveId } = useMarginNote();

  return (
    // hover·focus는 연결 텍스트를 함께 강조하는 시각 효과일 뿐 조작이 아니다
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      id={getNoteId(id)}
      role="note"
      className={styles.note}
      data-open={standalone || isOpen(id)}
      data-standalone={standalone || undefined}
      data-anchor-only={anchorOnly || undefined}
      data-note-key={id}
      data-active={activeId === id || undefined}
      onMouseEnter={() => setActiveId(id)}
      onMouseLeave={() => setActiveId(null)}
      onFocus={() => setActiveId(id)}
      onBlur={() => setActiveId(null)}
    >
      {/* 말풍선 아이콘 (장식). 역할(role="note")이 이미 메모임을 알린다 */}
      <span className={styles.label}>
        <Icon size="sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          >
            <path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
          </svg>
        </Icon>
      </span>
      {children}
    </div>
  );
}
