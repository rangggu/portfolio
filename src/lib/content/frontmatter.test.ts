import { describe, expect, it } from 'vitest';

import { parseProjectFrontmatter } from './frontmatter';

const valid = {
  title: '제목',
  summary: '요약',
  period: { start: '2024-03', end: '2024-08' },
  tags: ['React'],
  thumbnail: '/projects/sample/thumbnail.png',
  timelineId: 'sample',
  links: [],
  draft: false,
};

describe('parseProjectFrontmatter', () => {
  it('올바른 frontmatter를 그대로 돌려준다', () => {
    expect(parseProjectFrontmatter(valid, 'sample')).toEqual(valid);
  });

  it('draft를 생략하면 false, true를 주면 true다', () => {
    const { draft: _, ...withoutDraft } = valid;
    expect(parseProjectFrontmatter(withoutDraft, 'sample').draft).toBe(false);
    expect(
      parseProjectFrontmatter({ ...valid, draft: true }, 'sample').draft,
    ).toBe(true);
  });

  it('role은 선택이고, 주면 그대로, 빈 문자열이면 에러다', () => {
    expect(parseProjectFrontmatter(valid, 'sample').role).toBeUndefined();
    expect(
      parseProjectFrontmatter({ ...valid, role: '단독 개발' }, 'sample').role,
    ).toBe('단독 개발');
    expect(() =>
      parseProjectFrontmatter({ ...valid, role: ' ' }, 'sample'),
    ).toThrow(/role/);
  });

  it('order는 선택이고, 1 이상의 정수가 아니면 에러다', () => {
    expect(parseProjectFrontmatter(valid, 'sample').order).toBeUndefined();
    expect(
      parseProjectFrontmatter({ ...valid, order: 2 }, 'sample').order,
    ).toBe(2);
    for (const order of [0, 1.5, '1']) {
      expect(() =>
        parseProjectFrontmatter({ ...valid, order }, 'sample'),
      ).toThrow(/order/);
    }
  });

  it('coverLayout은 선택이고, framed와 full 말고는 에러다', () => {
    expect(
      parseProjectFrontmatter(valid, 'sample').coverLayout,
    ).toBeUndefined();
    expect(
      parseProjectFrontmatter({ ...valid, coverLayout: 'full' }, 'sample')
        .coverLayout,
    ).toBe('full');
    expect(() =>
      parseProjectFrontmatter({ ...valid, coverLayout: 'wide' }, 'sample'),
    ).toThrow(/coverLayout/);
  });

  it('intro, links, tags는 선택이다', () => {
    const { tags: _tags, links: _links, ...minimal } = valid;
    const result = parseProjectFrontmatter(minimal, 'sample');
    expect(result.tags).toEqual([]);
    expect(result.links).toEqual([]);
    expect(result.intro).toBeUndefined();
    expect(
      parseProjectFrontmatter(
        {
          ...valid,
          intro: '한 줄 소개',
          links: [{ label: 'GitHub', url: 'https://github.com/a/b' }],
        },
        'sample',
      ),
    ).toMatchObject({
      intro: '한 줄 소개',
      links: [{ label: 'GitHub', url: 'https://github.com/a/b' }],
    });
  });

  it('links는 label과 http(s) url이 있어야 한다', () => {
    expect(() =>
      parseProjectFrontmatter(
        { ...valid, links: [{ label: 'GitHub', url: 'github.com' }] },
        'sample',
      ),
    ).toThrow(/links/);
  });

  it('진행 중이면 period.end를 생략할 수 있다', () => {
    const result = parseProjectFrontmatter(
      { ...valid, period: { start: '2024-03' } },
      'sample',
    );
    expect(result.period).toEqual({ start: '2024-03' });
  });

  it.each([
    ['title 누락', { ...valid, title: undefined }, /title/],
    ['빈 summary', { ...valid, summary: '  ' }, /summary/],
    ['period 형식', { ...valid, period: { start: '2024.03' } }, /period.start/],
    ['없는 달', { ...valid, period: { start: '2024-13' } }, /period.start/],
    [
      'end가 start보다 앞섬',
      { ...valid, period: { start: '2024-08', end: '2024-03' } },
      /앞섭니다/,
    ],
    ['period가 문자열', { ...valid, period: '2024-03' }, /period/],
    ['빈 tags', { ...valid, tags: [] }, /tags/],
    [
      '다른 slug의 thumbnail',
      { ...valid, thumbnail: '/projects/other/thumbnail.png' },
      /thumbnail/,
    ],
    ['timelineId 누락', { ...valid, timelineId: undefined }, /timelineId/],
    ['draft가 문자열', { ...valid, draft: 'yes' }, /draft/],
  ])('%s이면 파일 이름과 함께 에러를 낸다', (_, data, message) => {
    expect(() => parseProjectFrontmatter(data, 'sample')).toThrow(message);
    expect(() => parseProjectFrontmatter(data, 'sample')).toThrow(
      'content/projects/sample.mdx',
    );
  });
});
