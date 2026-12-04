import { darkVariantSrc, hasPublicFile } from '@/lib/content/darkVariant';

/** 글 커버로 쓸 썸네일 파일이 public에 있는지 */
export function hasCover(thumbnail: string): boolean {
  return hasPublicFile(thumbnail);
}

/** 다크 테마용 커버: 썸네일 옆에 `{이름}.dark.{확장자}` 파일이 있으면 그 경로, 없으면 undefined */
export function darkCoverSrc(thumbnail: string): string | undefined {
  return darkVariantSrc(thumbnail);
}
