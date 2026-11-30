import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

import { OG_COLORS, OG_SIZE } from '@/lib/og/ogTheme';
import { RESUME } from '@/lib/resume';

const C = OG_COLORS;
const { profile } = RESUME;

/**
 * OG 엔진에 넣을 Pretendard. OG 엔진은 woff2·가변 폰트를 읽지 못해 굵기별 정적 원본(otf)을 그대로 읽는다.
 * OG 이미지는 빌드 때 정적으로 만들어지므로 브라우저로 보내지 않는다. 빌드 도구가 읽는 파일만 추적하도록 경로는 고정 문자열
 */
async function loadFonts() {
  const [regular, bold] = await Promise.all([
    readFile(
      join(
        process.cwd(),
        'node_modules/pretendard/dist/public/static/Pretendard-Regular.otf',
      ),
    ),
    readFile(
      join(
        process.cwd(),
        'node_modules/pretendard/dist/public/static/Pretendard-Bold.otf',
      ),
    ),
  ]);
  return [
    { name: 'Pretendard', data: regular, weight: 400 as const },
    { name: 'Pretendard', data: bold, weight: 700 as const },
  ];
}

/**
 * 사이트 대표 OG 이미지 하나 (모든 페이지 공용). 대표 문장을 크게, 이름·직함만 작게.
 * 바탕은 캔버스 색, 포인트색은 짧은 선 하나
 */
export async function siteOgImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 112px',
        backgroundColor: C['--color-bg-canvas'],
        fontFamily: 'Pretendard',
        color: C['--color-text-primary'],
      }}
    >
      <div
        style={{
          display: 'flex',
          width: 56,
          height: 6,
          marginBottom: 40,
          backgroundColor: C['--color-bg-accent'],
        }}
      />
      <div
        style={{
          display: 'flex',
          fontSize: 66,
          fontWeight: 700,
          letterSpacing: -2,
          lineHeight: 1.3,
          wordBreak: 'keep-all',
        }}
      >
        {profile.tagline}
      </div>
      <div
        style={{
          display: 'flex',
          marginTop: 36,
          fontSize: 32,
          color: C['--color-text-secondary'],
        }}
      >
        {`${profile.jobTitle} ${profile.name}`}
      </div>
    </div>,
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}
