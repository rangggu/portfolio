import type { TimelineItem } from '@/lib/resume/types';

/**
 * 경력 타임라인. 프로젝트 글은 글 frontmatter의 timelineId로 이 항목의 id를 가리키면 자동으로 연결된다.
 * 진행 중이면 period.end를 생략한다.
 *
 * 회사 항목의 projects는 그 회사에서 한 프로젝트 전부다. 프로젝트란 「그 밖의 프로젝트」(slug 없는 것)와
 * 경력기술서(인쇄)가 같이 쓴다. 케이스 스터디가 있으면 slug로 그 글을 가리킨다.
 * 제휴사 이름은 쓰지 않는다 (docs/product.md 「공개 금지 정보」).
 */
export const timeline = [
  {
    id: 'delivered',
    lane: 'company',
    name: '딜리버드코리아',
    role: '프론트엔드 개발자',
    period: { start: '2025-03' },
    summary: '구매대행, 배송대행 플랫폼',
    achievements: [
      '고객 화면의 주축 서비스인 스토어, 메인 페이지, 결제의 초기 설계와 지속적인 기능 확장 담당',
      '화면마다 흩어져 있던 UI와 로직을 디자인 시스템과 공통 컴포넌트로 통합하고, 팀 공통 개발 컨벤션 정립',
      '제휴 쇼핑몰용 임베드 SDK와 사내 기술 블로그의 설계 및 신규 개발',
      '스토어 매입 RPA, PR 알림, 팀 AI 개발 워크플로우로 반복 업무를 자동화하고 팀 개발 프로세스 개선',
      '다국어, 검색 엔진 최적화, 사용자 행동 분석 환경을 구축해 해외 고객 서비스의 기반 마련',
    ],
    links: [],
    official: {
      company: '(주)딜리버드코리아',
      department: '개발그룹 프론트개발팀',
      title: '매니저',
    },
    projects: [
      {
        name: '스토어 서비스',
        period: { start: '2025-03' },
        summary:
          '고객 화면의 주축이 된 스토어 메뉴의 초기 구조 설계와 지속적인 기능 확장',
        details: [
          '스토어 메인과 개별 상점 화면의 초기 구조 설계, 상품 API 연동과 데이터 가공 로직의 훅 분리',
          '외부 스토어 상품을 가져오는 크롤링 상품 상세 첫 도입, 이후 스크래퍼 기반 서비스로 확장',
          '없는 상품 링크, 품절, 불러오기 실패에 대한 예외 화면 처리',
          '제휴 스토어 입점에 맞춘 스토어별 설정과 기본값 대체 구조, 전용 견적 생성 API 연동',
          '화면마다 흩어진 검색 로직 5곳을 공통 훅 하나로 통합하고 인기 검색어, 최근 검색어, 검색 모달 재구축',
        ],
        tags: ['Next.js', 'TypeScript', 'TanStack Query'],
      },
      {
        name: '자동 견적: 폴링에서 SSE로',
        period: { start: '2026-08', end: '2026-09' },
        summary:
          '외부 스토어 상품 자동 견적의 진행 상태 수신을 폴링에서 SSE로 전환',
        details: [
          '폴링과 목업이 섞인 이중 구조를 SSE 단일 연결로 정리, 상품 정보 수집 6단계를 실시간으로 표시',
          '실패 시 수동 견적 화면으로 이동해 고객 흐름이 끊기지 않게 처리',
        ],
        tags: ['Next.js', 'TypeScript', 'SSE'],
        slug: 'auto-quote-sse',
      },
      {
        name: '체크아웃 결제 개편',
        period: { start: '2025-06', end: '2026-11' },
        summary: '구매대행, 배송대행 체크아웃의 결제 흐름 개편',
        details: [
          '결제 정보 조회와 결제 요청 API를 새 구조로 연동하고 API 클라이언트 분리와 공통 에러 핸들러 도입',
          '쿠폰 중복 처리와 정렬, 옵션과 스토어 정보를 반영한 결제 금액 계산 로직 재설계, 결제 대행사 결제 후 리다이렉트 처리',
          '관세 포함 배송(DDP) 대응, 운송사 선택 시 배송비 실시간 반영과 관세 조회 중 로딩 처리',
          '패키지 체크아웃 리팩토링과 옵션 서비스 단계 화면, 배송비 계산의 합산과 최댓값 전략 통합, 추가결제 수수료 연동',
        ],
        tags: ['Next.js', 'TypeScript', 'TanStack Query'],
      },
      {
        name: '메인 페이지 개편과 큐레이션',
        period: { start: '2026-08' },
        summary:
          '메인 페이지 전면 개편과 운영자가 직접 편집하는 큐레이션 시스템 개발',
        details: [
          '배너 캐러셀의 PC, 모바일 구조 분리와 메인 페이지 전면 개편',
          '메인 큐레이션 섹션과 기획전 페이지 구현, 새로고침 때 배너와 큐레이션이 밀리는 현상 제거',
          '큐레이션 어드민 단독 개발, 칩과 그룹 구성, 스코어 가중치 계산식, 서버 상품 검색',
          'react-hook-form과 zod로 폼 검증, 저장 단위를 서버 API와 1:1로 맞추고 저장하지 않고 나갈 때 경고',
        ],
        tags: ['Next.js', 'TypeScript', 'react-hook-form', 'zod'],
      },
      {
        name: 'B2C 디자인 시스템',
        period: { start: '2025-04' },
        summary: '고객 화면용 디자인 시스템 컴포넌트 개발과 화면 이관',
        details: [
          'B2C 컴포넌트 14종 중 12종 개발, 팝업과 바텀시트, 접근성 테스트',
          '고객 화면에 직접 쓰던 색상, 글꼴, 간격 값을 디자인 시스템 스타일로 이관',
          '디자인 시스템 버전을 단계별로 올리며 고객 화면 일괄 이관 (Button 33개, 뱃지 25개 파일), 어드민 B2B 화면 88개 파일 이관',
          '고객 화면 Storybook 도입과 공통 컴포넌트 스토리 작성 컨벤션 정립',
        ],
        tags: [
          'React',
          'TypeScript',
          'styled-components',
          'Storybook',
          'Rollup',
        ],
        slug: 'design-system',
      },
      {
        name: '프론트엔드 공통 구조 정비',
        period: { start: '2025-09', end: '2026-11' },
        summary: '고객 화면의 폴더 구조, 공통 컴포넌트, 화면 계층 체계 정비',
        details: [
          '폴더 구조 컨벤션 정의와 문서화, 레거시 컴포넌트, 타입, 유틸의 일괄 재배치',
          '모달 공통 핸들러와 상품 리스트 공통 컴포넌트 도입, 기존 래퍼 17개 파일 제거',
          '바텀 내비게이션 바 추가와 모바일 햄버거 메뉴 개편, z-index 8계층 체계 정립',
        ],
        tags: ['Next.js', 'TypeScript'],
      },
      {
        name: '다국어, 검색 엔진 최적화, 분석',
        period: { start: '2025-03', end: '2026-05' },
        summary:
          '해외 고객 서비스의 기반이 되는 다국어, 검색 엔진 최적화, 사용자 행동 분석 환경 구축',
        details: [
          '입사 첫 달 다국어 언어셋 구조를 세우고 전체 화면에 적용, 첫 진입 언어 자동 감지 재설계',
          'Schema.org 구조화 데이터, 메타 태그, 시맨틱 태그 적용과 레거시 페이지 검색 노출 리다이렉트',
          'GA4 이벤트 정리와 사용자 행동 분석 도구 도입',
        ],
        tags: ['Next.js', 'next-intl', 'SEO', 'GA4'],
      },
      {
        name: '임베드 SDK',
        period: { start: '2026-04', end: '2026-07' },
        summary:
          '제휴 쇼핑몰에 스크립트 한 줄로 설치하는 구매대행 연결 SDK 신규 개발',
        details: [
          '해외 사용자 감지 후 안내 모달과 구매 버튼 노출, 구매대행 결제로 연결',
          '쇼핑몰 스타일과 섞이지 않도록 Shadow DOM 안에 렌더링',
          '7.1MB 디자인 시스템 라이브러리 대신 필요한 값만 내부화해 번들 229KB',
          '연결 서비스의 주문 상세 페이지와 API 연동',
        ],
        tags: ['React', 'TypeScript', 'Shadow DOM', 'webpack', 'Jest'],
        slug: 'embed-sdk',
      },
      {
        name: '사내 기술 블로그',
        period: { start: '2026-10', end: '2026-11' },
        summary: '팀 기술 블로그 신규 구축',
        details: [
          '글 목록, 상세, 검색 화면과 AI 함께 쓰기 에디터, 자동 저장 충돌 처리, 변경 비교 보기 구현',
          '댓글 필터를 규칙 우선, 애매한 경우만 AI 판단으로 분리하고 걸러진 댓글은 담당자 Slack DM 알림',
        ],
        tags: ['Next.js', 'React', 'TypeScript', 'TanStack Query', 'Vitest'],
        slug: 'tech-blog',
      },
      {
        name: '구매대행 주문 자동화(RPA)',
        period: { start: '2026-02', end: '2026-07' },
        summary: '제휴 스토어 매입과 주문 수집을 브라우저 자동화로 전환',
        details: [
          '국내 H&B 스토어 매입 자동화 스크립트 작성, 로그인, 장바구니 정리, 품절과 제휴 배송 상품 처리, 결제',
          '주문 상세 크롤링 스크립트와 RPA 주문 응답 형식 정의',
          '자동화 액션 데이터 설정과 배포 러너 변경',
        ],
        tags: ['TypeScript', '브라우저 자동화'],
      },
      {
        name: '팀 개발 흐름 정비',
        period: { start: '2026-07', end: '2026-10' },
        summary: '팀이 같은 흐름으로 개발하고 배포할 수 있도록 협업 환경 정비',
        details: [
          'PR 슬랙 알림 워크플로를 여러 레포에 도입',
          '여러 레포의 환경 변수 파일 저장소 추적 해제와 예시 파일 정리',
          '머지를 막던 스테이징 단위 테스트 실패를 원인 커밋까지 추적해 정리, 실패 10건 → 0건',
        ],
        tags: ['GitHub Actions', 'Vitest'],
      },
      {
        name: '팀 AI 개발 워크플로우',
        period: { start: '2026-04' },
        summary: '팀이 함께 쓰는 AI 개발 워크플로우 사용과 개선',
        details: [
          '티켓 정리, 설계 문서, 구현, 마무리를 한 흐름으로 묶은 Claude Code 플러그인 개선',
          '작업 시작 명령, 마무리 시 문서 자동 번역 같은 반복 작업 자동화',
        ],
        tags: ['Claude Code', 'TypeScript'],
        slug: 'ai-workflow',
      },
    ],
  },
  {
    id: 'bitgaram',
    lane: 'company',
    name: '빛가람시스템',
    role: '프론트엔드 개발자',
    period: { start: '2023-09', end: '2024-12' },
    summary: '디지털 사이니지 관제 솔루션',
    achievements: [
      '공공기관과 기업에 납품되는 Bitlight의 신규 기능 개발, 유지보수, 장애 대응 담당',
      '레거시 코드를 React, TypeScript로 전환하고 공통 컴포넌트와 훅으로 재구성해 유지보수 기반 마련',
      '사용 데이터를 모을 수 없는 내부망 환경에서 설문으로 사용자 의견을 모아 콘텐츠 편집과 장치 모니터링 화면 개선',
      '데스크톱 키오스크 앱과 모바일 앱 개발로 웹 밖의 환경까지 서비스 영역 확장',
      '배포 자동화와 업무 매뉴얼 정비로 팀 개발, 운영 프로세스 개선',
    ],
    links: [],
    official: {
      company: '(주)빛가람시스템',
      department: '기업부설연구소 개발부',
      title: '연구원',
    },
    projects: [
      {
        name: 'Bitlight',
        period: { start: '2023-09', end: '2024-12' },
        summary:
          'DID, LED 같은 디지털 사이니지를 한 화면에서 관제하고 제어하는 플랫폼',
        details: [
          '기존 코드 React, TypeScript 마이그레이션, 공통 UI와 로직을 컴포넌트, 유틸, 커스텀 훅으로 분리',
          'WebSocket(STOMP)으로 LED 상태를 1초 간격으로 받아 차트로 보여 주는 감시제어 화면 구현',
          '콘텐츠 에디터에 끌어 놓기, 회전, 스냅, 그룹화 추가, 콘텐츠 제작 시간 8분 → 4.5분',
          '긴급 알림 과정 5번 클릭 → 3번 클릭',
          '음성 인식을 지원이 끝난 라이브러리에서 GCP STT로 전환, DALL-E 이미지 생성 도입',
          '날씨, 뉴스, 웹뷰 등 위젯 7종 개발',
          'GitHub Actions 배포 자동화, 배포 시간 20분 → 2분',
        ],
        tags: [
          'React',
          'TypeScript',
          'Recoil',
          'Tailwind CSS',
          'STOMP',
          'GitHub Actions',
        ],
        slug: 'bitlight-migration',
      },
      {
        name: '기업, 행사 안내 키오스크 앱',
        period: { start: '2024-01', end: '2024-01' },
        summary: '인터넷 없이 24시간 돌아가는 키오스크용 데스크톱 앱 단독 개발',
        details: [
          '로컬 파일 기반 데이터 로딩으로 오프라인 동작',
          '주기적인 상태 확인과 문제 발생 시 자동 재시작',
          '담당자가 파일을 바꾸면 재시작 없이 바로 반영',
        ],
        tags: ['Electron', 'React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        name: 'Dynamic Balance',
        period: { start: '2023-09', end: '2024-12' },
        summary: '인체 균형 능력 측정과 결과 확인 모바일 앱',
        details: [
          '입력값 자동 채움과 측정 장치 자동 연결, 측정 준비 10초 → 5초',
          '결과 확인과 출력 3단계 → 1단계, PDF 결과지 도입',
          '아동 모드, 가로 모드 추가, 기간별 비교용 Node.js API 개발',
        ],
        tags: ['React Native', 'TypeScript', 'Recoil', 'Node.js'],
      },
    ],
  },
  {
    id: 'heytossme',
    lane: 'side',
    name: 'HeyTossMe',
    role: '부트캠프 팀 프로젝트 프론트엔드',
    period: { start: '2023-02', end: '2023-04' },
    summary: '예약 상품 거래 플랫폼, 실시간 채팅과 알림 구현',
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
    summary: '온라인 전시와 작품 거래 플랫폼, 서비스 화면과 백오피스 담당',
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
    summary: '지뢰찾기 게임, 빈 칸을 이어서 여는 로직을 스택으로 구현',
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
    summary: '숲길에서 돌탑을 쌓는 3D 웹 게임, three.js와 Supabase로 개발',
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
      'Notion 이슈와 연결한 Claude Code 개발 흐름 플러그인, 이슈 작성부터 설계, 구현, 커밋까지 명령어로 진행',
    links: [],
  },
  {
    // 경력 프레임에서 「지금 보는 중」이 붙는다
    id: 'portfolio',
    lane: 'side',
    name: '이 포트폴리오',
    role: '개인',
    period: { start: '2026-09' },
    summary:
      '캔버스 위 프레임을 둘러보는 포트폴리오, 기획부터 디자인과 개발까지 단독 진행',
    links: [{ label: 'GitHub', url: 'https://github.com/rangggu/portfolio' }],
  },
] as const satisfies readonly TimelineItem[];

export type TimelineId = (typeof timeline)[number]['id'];
