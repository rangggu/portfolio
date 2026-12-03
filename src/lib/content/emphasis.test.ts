import { describe, expect, it } from 'vitest';

import { splitEmphasis } from './emphasis';

describe('splitEmphasis', () => {
  it('강조가 없으면 한 조각이다', () => {
    expect(splitEmphasis('그대로예요.')).toEqual([
      { text: '그대로예요.', strong: false },
    ]);
  });

  it('**로 감싼 부분만 강조 조각이 된다', () => {
    expect(splitEmphasis('그래서 **SSE 연결 하나로** 받았어요.')).toEqual([
      { text: '그래서 ', strong: false },
      { text: 'SSE 연결 하나로', strong: true },
      { text: ' 받았어요.', strong: false },
    ]);
  });

  it('여러 군데와 맨 앞, 맨 끝 강조도 나눈다', () => {
    expect(splitEmphasis('**약 34%** 올랐고 **두 배**')).toEqual([
      { text: '약 34%', strong: true },
      { text: ' 올랐고 ', strong: false },
      { text: '두 배', strong: true },
    ]);
  });

  it('짝이 맞지 않는 **는 글자 그대로 둔다', () => {
    expect(splitEmphasis('별표 ** 하나')).toEqual([
      { text: '별표 ** 하나', strong: false },
    ]);
  });

  it('빈 문자열은 조각이 없다', () => {
    expect(splitEmphasis('')).toEqual([]);
  });
});
