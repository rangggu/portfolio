import type { Heading, Root } from 'mdast';

const ID_PATTERN = /\s*\{#([a-z0-9]+(?:-[a-z0-9]+)*)\}\s*$/;

/**
 * 제목 끝의 `{#id}`를 떼어 낸다. `### 제목 {#rpa-structure}` → { text: '### 제목', id: 'rpa-structure' }.
 * id는 영문 소문자, 숫자, 하이픈만 받는다 (주소에 그대로 쓰이므로)
 */
export function splitHeadingId(text: string): { text: string; id?: string } {
  const match = ID_PATTERN.exec(text);
  if (!match?.[1]) return { text };
  return { text: text.slice(0, match.index), id: match[1] };
}

/**
 * remark 플러그인: 제목 끝의 `{#id}`를 HTML id로 옮긴다. MDX에서는 중괄호가 식이 되므로 글에는 `\{#id}`로 쓴다.
 * 글 안의 다른 곳에서 `#id`로 그 제목에 이어 줄 때 쓴다 (주요 업무 → 기술적 의사결정)
 */
export function remarkHeadingId() {
  return (tree: Root) => {
    for (const node of tree.children) {
      if (node.type === 'heading') applyHeadingId(node);
    }
  };
}

function applyHeadingId(heading: Heading) {
  const last = heading.children.at(-1);
  if (last?.type !== 'text') return;
  const { text, id } = splitHeadingId(last.value);
  if (!id) return;
  last.value = text;
  heading.data = {
    ...heading.data,
    hProperties: { ...heading.data?.hProperties, id },
  };
}
