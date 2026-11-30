/**
 * 폰트 서브셋 글자를 모을 파일 (프로젝트 루트 기준 글롭). 빌드 전에 scripts/build-font.mjs가 쓴다.
 * 테스트 파일은 화면에 나오지 않으므로 뺀다.
 */
export const GLYPH_SOURCE_PATTERNS = {
  script: ['content/**/*.ts', 'src/**/*.ts', 'src/**/*.tsx'],
  mdx: ['content/**/*.mdx'],
} as const;

export const GLYPH_SOURCE_EXCLUDE = /\.test\.tsx?$/;

/**
 * 소스 문자열에 없어도 화면에 나올 수 있는 글자.
 * ASCII 인쇄 문자 전체(입력·주소·코드)와 런타임 날짜 표기(toLocaleDateString('ko-KR'))의 단위
 */
export const ALWAYS_INCLUDED_TEXT =
  Array.from({ length: 0x7e - 0x20 + 1 }, (_, index) =>
    String.fromCharCode(0x20 + index),
  ).join('') + '년월일';

/**
 * 사이트용 Pretendard 위치 (프로젝트 루트 기준). 빌드 전(prebuild)에는 서브셋, 개발 서버 전(predev)에는 원본이 들어간다.
 * 만들어지는 파일이라 커밋하지 않는다 (.gitignore)
 */
export const FONT_OUTPUT_PATH = 'src/styles/fonts/generated/pretendard.woff2';
