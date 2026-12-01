import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** 글 커버로 쓸 썸네일 파일이 public에 있는지 (빌드 때 정적 생성이라 파일을 직접 본다) */
export function hasCover(thumbnail: string): boolean {
  return existsSync(join(process.cwd(), 'public', thumbnail));
}
