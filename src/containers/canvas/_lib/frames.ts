export interface FrameDefinition {
  id: string;
  /** 이름표 번호. 첫 화면은 번호 없이 표시한다 (시안 CanvasHero) */
  number?: string;
  label: string;
  /** 프레임 주소 (docs/product.md 프레임별 라우트) */
  path: string;
  /** 검색용 설명. 비어 있으면 사이트 기본 설명을 쓴다 (docs/conventions/seo.md) */
  description?: string;
}

/** 캔버스 프레임 목록. 실제 문서 순서와 같다 (docs/product.md 프레임 배치). */
export const FRAMES = [
  { id: 'hero', label: '첫 화면', path: '/' },
  { id: 'about', number: '01', label: '소개', path: '/about' },
  { id: 'career', number: '02', label: '경력', path: '/career' },
  { id: 'projects', number: '03', label: '프로젝트', path: '/projects' },
  { id: 'skills', number: '04', label: '기술', path: '/skills' },
  { id: 'education', number: '05', label: '학력·자격', path: '/education' },
  { id: 'contact', number: '06', label: '연락처', path: '/contact' },
] as const satisfies readonly FrameDefinition[];

export type CanvasFrame = (typeof FRAMES)[number];

export type FrameId = CanvasFrame['id'];

export const FRAME_IDS: readonly FrameId[] = FRAMES.map((frame) => frame.id);

export function getFrameHeadingId(frameId: FrameId): string {
  return `${frameId}-title`;
}

/** 프레임 이름표의 이름과 주소. 예: { name: '01 소개', path: '/about' } (Frame이 간격을 두고 나란히 그린다) */
export function getFrameLabel(frame: CanvasFrame): {
  name: string;
  path: string;
} {
  const name =
    'number' in frame ? `${frame.number} ${frame.label}` : frame.label;

  return { name, path: frame.path };
}

/** 주소에 맞는 프레임. 캔버스 주소가 아니면 undefined */
export function getFrameByPath(pathname: string): CanvasFrame | undefined {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;
  return FRAMES.find((frame) => frame.path === normalized);
}

export function getFrame(frameId: FrameId): CanvasFrame {
  const frame = FRAMES.find((item) => item.id === frameId);
  if (!frame) throw new Error(`알 수 없는 프레임: ${frameId}`);
  return frame;
}
