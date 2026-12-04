'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import styles from './MarginNote.module.css';

interface MarginNoteContextValue {
  /** 넓은 프레임(메모가 본문 오른쪽에 항상 보임)인지. CSS 컨테이너 쿼리 결과를 읽는다 */
  wide: boolean;
  getNoteId: (id: string) => string;
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
}

const MarginNoteContext = createContext<MarginNoteContextValue | null>(null);

export function useMarginNote(): MarginNoteContextValue {
  const context = useContext(MarginNoteContext);
  if (!context) {
    throw new Error(
      'MarginNoteAnchor와 MarginNote는 MarginNoteGroup 안에서 써야 합니다',
    );
  }
  return context;
}

interface MarginNoteProviderProps {
  text: React.ReactNode;
  notes: React.ReactNode;
}

/**
 * 레이아웃(넓음/좁음)은 CSS 컨테이너 쿼리가 정하고, JS는 그 결과(--margin-note-mode)만 읽어
 * aria-expanded를 맞춘다. 기준 값을 JS에 중복해서 두지 않는다.
 */
export function MarginNoteProvider({ text, notes }: MarginNoteProviderProps) {
  const groupId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const [wide, setWide] = useState(false);
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const readMode = () =>
      setWide(
        getComputedStyle(root).getPropertyValue('--margin-note-mode').trim() ===
          'wide',
      );
    readMode();
    const observer = new ResizeObserver(readMode);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // 연결선: 연결 텍스트의 마지막 줄 높이에서 본문 열 오른쪽 끝 → 간격 가운데에서 꺾어 → 메모 아이콘 높이로.
  // 선이 본문 글자를 가로지르지 않도록 본문 열과 메모 열 사이 간격 안에서만 그린다. 보이고 숨기는 건 CSS가 맡는다
  useLayoutEffect(() => {
    const root = rootRef.current;
    const text = textRef.current;
    const line = lineRef.current;
    const dot = dotRef.current;
    if (!wide || !activeId || !root || !text || !line || !dot) return;
    const noteId = `${groupId}-${activeId}`;
    const note = document.getElementById(noteId);
    const anchor = root.querySelector(`[aria-controls="${noteId}"]`);
    if (!note) return;

    const rootBox = root.getBoundingClientRect();
    const noteBox = note.getBoundingClientRect();
    const label = note.firstElementChild?.getBoundingClientRect() ?? noteBox;
    const endX = noteBox.left - rootBox.left;
    const endY = label.top + label.height / 2 - rootBox.top;
    const textRight = text.getBoundingClientRect().right - rootBox.left;
    let startX = textRight;

    // 연결 텍스트가 있으면 그 마지막 줄에서, 블록 메모(standalone)면 블록 오른쪽 끝의 메모 아이콘 높이에서 출발한다
    let startY = endY;
    if (anchor) {
      const anchorLines = anchor.getClientRects();
      const anchorLine = anchorLines[anchorLines.length - 1];
      if (!anchorLine) return;
      startY = anchorLine.top + anchorLine.height / 2 - rootBox.top;
      // 연결 텍스트가 있는 줄의 글이 끝나는 곳 바로 옆에서 출발한다 (짧은 줄이면 본문 열 끝까지 선이 늘어지지 않게)
      const block = anchor.closest('p, li') ?? anchor;
      const range = document.createRange();
      range.selectNodeContents(block);
      let lineRight = anchorLine.right;
      for (const rect of range.getClientRects()) {
        if (
          rect.width > 0 &&
          rect.top < anchorLine.bottom &&
          rect.bottom > anchorLine.top
        ) {
          lineRight = Math.max(lineRight, rect.right);
        }
      }
      // 토큰(--spacing-12)은 rem이라 루트 글자 크기로 px로 바꾼다
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      );
      const gap =
        parseFloat(getComputedStyle(root).getPropertyValue('--spacing-12')) *
        rem;
      startX = Math.min(lineRight + gap - rootBox.left, textRight);
    } else if (!note.hasAttribute('data-standalone')) {
      return;
    }
    // 꺾는 자리는 본문 열과 메모 열 사이 간격 가운데: 세로 선이 다른 줄의 글자를 지나지 않게
    const bendX = (textRight + endX) / 2;
    line.setAttribute(
      'd',
      `M ${startX} ${startY} H ${bendX} V ${endY} H ${endX}`,
    );
    dot.setAttribute('cx', String(startX));
    dot.setAttribute('cy', String(startY));
  }, [wide, activeId, groupId]);

  const toggle = useCallback((id: string) => {
    setOpenIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const value = useMemo<MarginNoteContextValue>(
    () => ({
      wide,
      getNoteId: (id) => `${groupId}-${id}`,
      isOpen: (id) => openIds.has(id),
      toggle,
      activeId,
      setActiveId,
    }),
    [wide, groupId, openIds, toggle, activeId],
  );

  return (
    <MarginNoteContext value={value}>
      <div ref={rootRef} className={styles.group} data-margin-note-group="">
        {/* 본문(문단, 그림, 코드)에 마우스를 올려도 그 메모가 강조된다. 시각 효과일 뿐 조작이 아니고, 키보드는 연결 텍스트의 focus가 맡는다 */}
        {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
        <div
          ref={textRef}
          className={styles.text}
          // mouseover: 연결 텍스트에서 나와 같은 문단의 다른 글자로 옮겨도 다시 강조되게 (연결 텍스트 위에서는 그 메모가 우선)
          // eslint-disable-next-line jsx-a11y/mouse-events-have-key-events
          onMouseOver={(event) => {
            if (
              event.target instanceof Element &&
              event.target.closest('[aria-controls]')
            ) {
              return;
            }
            const root = rootRef.current;
            const note =
              root?.querySelector<HTMLElement>('[data-standalone]') ??
              root?.querySelector<HTMLElement>('[data-note-key]');
            // 연결 텍스트에서만 강조하는 메모(anchorOnly)는 문단의 다른 글자에서는 강조하지 않는다
            if (note?.dataset.anchorOnly !== undefined) return;
            if (note?.dataset.noteKey) setActiveId(note.dataset.noteKey);
          }}
          onMouseLeave={() => setActiveId(null)}
        >
          {text}
        </div>
        <div className={styles.notes}>{notes}</div>
        <svg className={styles.connector} aria-hidden="true">
          <path ref={lineRef} className={styles.connectorLine} />
          <circle ref={dotRef} className={styles.connectorDot} />
        </svg>
      </div>
    </MarginNoteContext>
  );
}
