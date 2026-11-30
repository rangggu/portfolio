import styles from './YearSpan.module.css';

interface YearSpanProps {
  start: number;
  end: number;
}

/** 행의 연도. 여러 해면 시작 해 아래에 「~ 끝 해」 (넓은 프레임은 두 줄, 좁으면 한 줄). 두 해는 같은 글자로 둔다 */
export function YearSpan({ start, end }: YearSpanProps) {
  return (
    <span className={styles.root}>
      <span>{start}</span>
      {start !== end && <span>~ {end}</span>}
    </span>
  );
}
