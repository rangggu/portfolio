/**
 * 사이트용 Pretendard를 만든다 (docs/conventions/design-tokens.md 「폰트 서브셋」). 결과는 커밋하지 않는다 (.gitignore).
 * - 기본 (prebuild): 이력서 데이터·프로젝트 글·UI 문자열의 글자와 굵기 400~700만 남긴 서브셋. 빌드마다 지금 내용으로 새로 만든다
 * - --full (predev): 원본을 그대로 복사. 개발 중 문구를 바꿔도 새 글자가 바로 보이게
 *
 * 사용법: yarn build·yarn dev가 자동으로 부른다
 */
import {
  copyFileSync,
  globSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { dirname } from 'node:path';
import subsetFont from 'subset-font';
import {
  textFromMdx,
  textFromScript,
  toGlyphs,
} from '../src/lib/fonts/collectGlyphs.ts';
import {
  ALWAYS_INCLUDED_TEXT,
  FONT_OUTPUT_PATH,
  GLYPH_SOURCE_EXCLUDE,
  GLYPH_SOURCE_PATTERNS,
} from '../src/lib/fonts/glyphSources.ts';

const SOURCE_FONT =
  'node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2';

/** 굵기 토큰(--font-weight-*) 범위 */
const WEIGHT_RANGE = { min: 400, max: 700 };

mkdirSync(dirname(FONT_OUTPUT_PATH), { recursive: true });

if (process.argv.includes('--full')) {
  copyFileSync(SOURCE_FONT, FONT_OUTPUT_PATH);
  console.log(`Pretendard 원본 → ${FONT_OUTPUT_PATH} (개발 서버용)`);
  process.exit(0);
}

const files = (patterns) =>
  patterns
    .flatMap((pattern) => globSync(pattern))
    .filter((file) => !GLYPH_SOURCE_EXCLUDE.test(file))
    .sort();

const text = [
  ALWAYS_INCLUDED_TEXT,
  ...files(GLYPH_SOURCE_PATTERNS.script).map((file) =>
    textFromScript(readFileSync(file, 'utf8'), file),
  ),
  ...files(GLYPH_SOURCE_PATTERNS.mdx).map((file) =>
    textFromMdx(readFileSync(file, 'utf8')),
  ),
].join('\n');

const glyphs = toGlyphs(text);
const subset = await subsetFont(readFileSync(SOURCE_FONT), glyphs.join(''), {
  targetFormat: 'woff2',
  variationAxes: { wght: WEIGHT_RANGE },
  // 대체 글리프(GSUB: 숫자 모양·스타일 세트 등)는 쓰지 않는다. tabular-nums는 고정폭 시스템 폰트(mono)에만 쓴다.
  // 한글은 완성형 글자라 대체 글리프 없이 그대로 그려진다. 켜면 69KB → 끄면 53KB
  noLayoutClosure: true,
});

writeFileSync(FONT_OUTPUT_PATH, subset);

const hangul = glyphs.filter((glyph) => /\p{Script=Hangul}/u.test(glyph));
console.log(
  `Pretendard 서브셋: 글자 ${glyphs.length}개 (한글 ${hangul.length}개) → ${FONT_OUTPUT_PATH} ${(subset.length / 1024).toFixed(1)}KB`,
);
