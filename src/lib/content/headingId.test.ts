import type { Root } from 'mdast';
import { describe, expect, it } from 'vitest';

import { remarkHeadingId, splitHeadingId } from './headingId';

describe('splitHeadingId', () => {
  it('끝의 {#id}를 떼어 id로 준다', () => {
    expect(splitHeadingId('번역은 자동으로 {#auto-translate}')).toEqual({
      text: '번역은 자동으로',
      id: 'auto-translate',
    });
  });

  it('id가 없으면 글자 그대로다', () => {
    expect(splitHeadingId('번역은 자동으로')).toEqual({
      text: '번역은 자동으로',
    });
  });

  it('끝이 아니면 id로 보지 않는다', () => {
    expect(splitHeadingId('{#a} 앞에 있어요')).toEqual({
      text: '{#a} 앞에 있어요',
    });
  });

  it('대문자나 공백이 든 id는 받지 않는다', () => {
    expect(splitHeadingId('제목 {#Auto Translate}')).toEqual({
      text: '제목 {#Auto Translate}',
    });
  });
});

describe('remarkHeadingId', () => {
  it('제목의 {#id}를 HTML id로 옮기고 글자에서 뺀다', () => {
    const tree: Root = {
      type: 'root',
      children: [
        {
          type: 'heading',
          depth: 3,
          children: [{ type: 'text', value: '스크립트는 DB에 {#rpa}' }],
        },
      ],
    };
    remarkHeadingId()(tree);
    expect(tree.children[0]).toMatchObject({
      children: [{ type: 'text', value: '스크립트는 DB에' }],
      data: { hProperties: { id: 'rpa' } },
    });
  });
});
