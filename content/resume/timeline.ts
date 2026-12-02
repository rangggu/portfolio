import type { TimelineItem } from '@/lib/resume/types';

/**
 * 경력 타임라인. 프로젝트 글은 글 frontmatter의 timelineId로 이 항목의 id를 가리키면 자동으로 연결된다.
 * 진행 중이면 period.end를 생략한다.
 * 회사에서 한 프로젝트는 여기 두지 않고 content/projects의 글로만 관리한다.
 * 제휴사 이름은 쓰지 않는다 (docs/product.md 「공개 금지 정보」).
 */
export const timeline = [
  {
    id: 'delivered',
    lane: 'company',
    name: '딜리버드코리아',
    role: '프론트엔드 개발자',
    period: { start: '2025-03' },
    summary: '해외 구매대행, 배송대행 이커머스 플랫폼',
    achievements: [
      '고객 화면의 주축 서비스인 메인 페이지, 스토어, 결제의 초기 설계와 지속적인 기능 확장 담당',
      '운영 요구가 바뀔 때마다 개발이 필요하던 기능을 설정만으로 대응할 수 있는 구조로 전환',
      '화면마다 흩어져 있던 UI와 로직을 디자인 시스템과 공통 컴포넌트로 통합하고, 팀 공통 개발 컨벤션 정리',
      '제휴 쇼핑몰 연결 SDK와 사내 기술 블로그의 설계 및 신규 개발',
      '스토어 매입 RPA, PR 알림, 팀 AI 개발 워크플로우로 반복 업무를 자동화하고 팀 개발 프로세스 개선',
      '다국어, 검색 엔진 최적화, 사용자 행동 분석 환경을 구축해 해외 고객 서비스의 기반 마련',
    ],
    links: [],
    official: {
      company: '(주)딜리버드코리아',
      department: '개발그룹 프론트개발팀',
      title: '매니저',
    },
  },
  {
    id: 'bitgaram',
    lane: 'company',
    name: '빛가람시스템',
    role: '프론트엔드 개발자',
    period: { start: '2023-09', end: '2024-12' },
    summary: '디지털 사이니지 관제 솔루션',
    achievements: [
      '공공기관과 기업에 납품되는 디지털 사이니지 관제 솔루션 Bitlight의 고도화를 맡아 신규 기능 개발부터 유지보수, 장애 대응까지 담당',
      '레거시 코드를 React, TypeScript로 전환하고 공통 컴포넌트와 훅으로 재구성해 유지보수 기반 마련',
      '실시간 장치 감시제어 대시보드를 구현하고, 사용자 설문을 바탕으로 콘텐츠 에디터의 편집 기능 확장',
      '데스크톱 키오스크 앱과 모바일 앱 개발로 웹 밖의 환경까지 서비스 영역 확장',
    ],
    links: [],
    official: {
      company: '(주)빛가람시스템',
      department: '기업부설연구소 개발부',
      title: '연구원',
    },
  },
  {
    id: 'heytossme',
    lane: 'side',
    name: 'HeyTossMe',
    role: '부트캠프 팀 프로젝트 프론트엔드',
    period: { start: '2023-02', end: '2023-04' },
    summary: '예약 상품 거래 플랫폼의 실시간 채팅과 알림 구현',
    links: [
      { label: '사이트', url: 'https://heytossme.netlify.app/' },
      { label: 'GitHub', url: 'https://github.com/rangggu/hey-tossme-FE' },
    ],
    dimmed: true,
  },
  {
    id: 'whats-in-my-basket',
    lane: 'side',
    name: "What's in my basket",
    role: '개인 리팩토링',
    period: { start: '2023-07', end: '2023-07' },
    summary: '부트캠프 쇼핑몰 프로젝트를 혼자 다시 정리한 리팩토링',
    links: [
      { label: '사이트', url: 'https://whatsinmybasket.vercel.app' },
      {
        label: 'GitHub',
        url: 'https://github.com/rangggu/whatsinmybasket_repactoring',
      },
    ],
    dimmed: true,
  },
  {
    id: 'superposition',
    lane: 'side',
    name: 'SuperPosition',
    role: '사이드 프로젝트 프론트엔드 리드',
    period: { start: '2023-11', end: '2024-08' },
    summary: '온라인 전시와 작품 거래 플랫폼의 서비스 화면과 백오피스 개발',
    links: [
      { label: 'GitHub', url: 'https://github.com/rangggu/Super_FE_Remake' },
    ],
  },
  {
    id: 'minesweeper',
    lane: 'side',
    name: 'MineSweeper',
    role: '개인',
    period: { start: '2024-10', end: '2024-10' },
    summary: '지뢰찾기 게임의 빈 칸 연쇄 열기를 스택으로 구현',
    links: [
      { label: '사이트', url: 'https://ranggu-minesweeper.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/rangggu/minesweeper' },
    ],
  },
  {
    id: 'dolmung',
    lane: 'side',
    name: '돌멍',
    role: '개인',
    period: { start: '2026-11', end: '2026-11' },
    summary: '숲길에서 돌탑을 쌓는 3D 웹 게임을 three.js와 Supabase로 개발',
    links: [{ label: '사이트', url: 'https://dolmung.vercel.app/' }],
  },
  {
    // 레포는 비공개라 링크 없이 둔다
    id: 'ggu',
    lane: 'side',
    name: 'ggu',
    role: '개인',
    period: { start: '2026-11', end: '2026-11' },
    summary:
      'Notion 이슈에서 설계, 구현, 커밋까지 명령어로 이어 가는 Claude Code 플러그인 개발',
    links: [],
  },
  {
    // 경력 프레임에서 「지금 보는 중」이 붙는다
    id: 'portfolio',
    lane: 'side',
    name: 'Myu의 포트폴리오',
    role: '개인',
    period: { start: '2026-09' },
    summary:
      '캔버스 위 프레임을 둘러보는 사이트의 기획, 디자인, 개발 단독 진행',
    links: [{ label: 'GitHub', url: 'https://github.com/rangggu/portfolio' }],
  },
] as const satisfies readonly TimelineItem[];

export type TimelineId = (typeof timeline)[number]['id'];
