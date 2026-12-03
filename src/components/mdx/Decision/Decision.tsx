import { Text } from '@/components/ui/Text/Text';
import { splitEmphasis } from '@/lib/content/emphasis';
import styles from './Decision.module.css';

/** 한 줄이면 문자열, 여러 갈래면 줄마다 항목 하나 */
type DecisionText = string | readonly string[];

interface DecisionProps {
  /** 왜 결정이 필요했나 */
  background: DecisionText;
  /** 무엇을 보고 어떻게 정했나 */
  judgment: DecisionText;
  /** 그래서 어떻게 됐나 (성과 절과 겹치지 않게, 대가도 함께) */
  result: DecisionText;
}

const ROWS = [
  ['배경', 'background'],
  ['판단', 'judgment'],
  ['결과', 'result'],
] as const;

/**
 * 기술적 의사결정 한 건: 배경 → 판단 → 결과를 왼쪽 흐름선 위의 점과 라벨로 이어 보여 준다.
 * 라벨마다 1~3문장의 줄글(「~했어요」)로 무엇을 문제로 봤고 어떻게 풀었는지 쓴다. 여러 갈래로 나눠야 하면 줄 목록도 받는다. 제목은 바로 위 h3.
 * 문자열 안의 `**핵심 구절**`은 굵게 보인다 (판단마다 한 구절만)
 */
export function Decision(props: DecisionProps) {
  return (
    <dl className={styles.root}>
      {ROWS.map(([label, key]) => (
        <div key={key} className={styles.row}>
          <Text
            as="dt"
            variant="caption"
            tone="secondary"
            className={styles.label}
          >
            {label}
          </Text>
          <Text as="dd" variant="bodyMd">
            <DecisionLines text={props[key]} />
          </Text>
        </div>
      ))}
    </dl>
  );
}

function DecisionLines({ text }: { text: DecisionText }) {
  if (typeof text === 'string') return <Emphasized text={text} />;
  return (
    <ul className={styles.lines}>
      {text.map((line) => (
        <li key={line}>
          <Emphasized text={line} />
        </li>
      ))}
    </ul>
  );
}

function Emphasized({ text }: { text: string }) {
  return splitEmphasis(text).map((segment, index) =>
    segment.strong ? (
      <strong key={index} className={styles.strong}>
        {segment.text}
      </strong>
    ) : (
      segment.text
    ),
  );
}
