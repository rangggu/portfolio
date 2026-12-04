import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** public 아래 경로의 파일이 있는지 (빌드 때 정적 생성이라 파일을 직접 본다) */
export function hasPublicFile(src: string): boolean {
  return existsSync(join(process.cwd(), 'public', src));
}

/** 그림 경로 옆의 다크 테마용 경로 `{이름}.dark.{확장자}`. 확장자가 없으면 undefined */
export function darkVariantPath(src: string): string | undefined {
  const dark = src.replace(/(\.[^./]+)$/, '.dark$1');
  return dark === src ? undefined : dark;
}

/**
 * 다크 테마용 그림: 옆에 `{이름}.dark.{확장자}` 파일이 있으면 그 경로, 없으면 undefined.
 * 다크 모드가 있는 결과물을 테마에 맞는 화면으로 보여 주려고 쓴다 (글 커버, 글 안 그림)
 */
export function darkVariantSrc(src: string): string | undefined {
  const dark = darkVariantPath(src);
  return dark && hasPublicFile(dark) ? dark : undefined;
}
