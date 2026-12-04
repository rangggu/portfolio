import { describe, expect, it } from 'vitest';

import { darkVariantPath } from './darkVariant';

describe('darkVariantPath', () => {
  it('확장자 앞에 .dark를 넣는다', () => {
    expect(darkVariantPath('/projects/tech-blog/editor.png')).toBe(
      '/projects/tech-blog/editor.dark.png',
    );
  });

  it('폴더 이름의 점은 건드리지 않는다', () => {
    expect(darkVariantPath('/projects/v1.2/cover.webp')).toBe(
      '/projects/v1.2/cover.dark.webp',
    );
  });

  it('확장자가 없으면 undefined', () => {
    expect(darkVariantPath('/projects/v1.2/cover')).toBeUndefined();
  });
});
