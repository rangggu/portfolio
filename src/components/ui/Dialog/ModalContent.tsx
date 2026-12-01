import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import { Text } from '../Text/Text';
import styles from './ModalContent.module.css';

interface ModalContentProps {
  titleId: string;
  descriptionId: string;
  title: string;
  description?: string;
  footer?: React.ReactNode;
  actions?: React.ReactNode;
  focusContent?: boolean;
  /** 제목 바를 내용 위에 겹쳐 띄운다. 내용이 스크롤되면 바에 바탕이 생긴다 */
  headerOverlay?: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

/** Dialog·BottomSheet 안쪽: 제목·닫기 버튼, 설명, 내용(넘치면 스크롤), 버튼 영역 (index에서 내보내지 않는다) */
export function ModalContent({
  titleId,
  descriptionId,
  title,
  description,
  footer,
  actions,
  focusContent,
  headerOverlay,
  onClose,
  children,
}: ModalContentProps) {
  const [scrolled, setScrolled] = useState(false);
  // 겹쳐 뜨는 제목 바의 높이: 스크롤바가 바 아래에서 시작하도록 스크롤바 길 위쪽을 이만큼 비운다
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!headerOverlay || !header) return;
    const observer = new ResizeObserver(() =>
      setHeaderHeight(header.offsetHeight),
    );
    observer.observe(header);
    return () => observer.disconnect();
  }, [headerOverlay]);

  return (
    <>
      <div
        ref={headerRef}
        className={styles.header}
        data-overlay={headerOverlay || undefined}
        data-scrolled={(headerOverlay && scrolled) || undefined}
      >
        <Heading
          level={2}
          variant="headingLg"
          id={titleId}
          className={styles.title}
        >
          {title}
        </Heading>
        <div className={styles.actions}>
          {actions}
          <IconButton aria-label="닫기" type="button" onClick={onClose}>
            <Icon>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </Icon>
          </IconButton>
        </div>
      </div>
      {description && (
        <Text
          id={descriptionId}
          tone="secondary"
          className={styles.description}
        >
          {description}
        </Text>
      )}
      <div
        className={styles.body}
        role="region"
        aria-labelledby={titleId}
        // 긴 내용을 방향키·Page Down으로 스크롤할 수 있게 스크롤 영역이 포커스를 받는다 (axe scrollable-region-focusable).
        // 내용을 누르면 이 영역에 포커스가 와서 키 스크롤이 이 영역에 간다
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        data-modal-initial-focus={focusContent || undefined}
        data-header-overlay={headerOverlay || undefined}
        style={
          headerOverlay
            ? ({
                '--modal-header-height': `${headerHeight}px`,
              } as CSSProperties)
            : undefined
        }
        onScroll={
          headerOverlay
            ? (event) => setScrolled(event.currentTarget.scrollTop > 0)
            : undefined
        }
      >
        {children}
      </div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </>
  );
}
