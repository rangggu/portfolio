export interface EmphasisSegment {
  text: string;
  strong: boolean;
}

/**
 * 문자열 안의 `**강조**`를 조각으로 나눈다 (MDX 컴포넌트의 문자열 속성은 마크다운으로 해석되지 않아서).
 * 짝이 맞지 않는 `**`는 글자 그대로 둔다
 */
export function splitEmphasis(text: string): EmphasisSegment[] {
  const segments: EmphasisSegment[] = [];
  const pattern = /\*\*(.+?)\*\*/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index;
    if (start > last) {
      segments.push({ text: text.slice(last, start), strong: false });
    }
    segments.push({ text: match[1] ?? '', strong: true });
    last = start + match[0].length;
  }
  if (last < text.length) {
    segments.push({ text: text.slice(last), strong: false });
  }
  return segments;
}
