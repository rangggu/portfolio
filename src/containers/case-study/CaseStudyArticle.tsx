import { Heading } from '@/components/ui/Heading/Heading';
import { Prose } from '@/components/ui/Prose/Prose';
import { Stack } from '@/components/ui/Stack/Stack';
import { Tag } from '@/components/ui/Tag/Tag';
import { TagLink } from '@/components/ui/Tag/TagLink';
import { Text } from '@/components/ui/Text/Text';
import type { ProjectMeta } from '@/lib/content/projects';
import { formatPeriod } from '@/lib/format/period';

import { Cover } from './_components/Cover/Cover';
import { darkCoverSrc, hasCover } from './_lib/cover';
import styles from './CaseStudyArticle.module.css';

interface CaseStudyArticleProps {
  meta: ProjectMeta;
  /** page: 단독 페이지. modal: 캔버스 위 모달 (제목 바가 제목이라 큰 제목(h1)을 그리지 않고 위아래 여백을 줄인다) */
  layout?: 'page' | 'modal';
  /** 컴파일된 MDX 본문 */
  children: React.ReactNode;
}

export function CaseStudyArticle({
  meta,
  layout = 'page',
  children,
}: CaseStudyArticleProps) {
  // 썸네일 파일이 있는 글만 커버를 그린다. 모달은 커버가 모달 끝까지 차도록 본문 열(Prose) 밖에 둔다
  const cover = hasCover(meta.thumbnail);
  const darkCover = darkCoverSrc(meta.thumbnail);

  return (
    <article className={styles.root} data-layout={layout}>
      {cover && layout === 'modal' && (
        <Cover
          src={meta.thumbnail}
          darkSrc={darkCover}
          layout={meta.coverLayout}
          bleed
        />
      )}
      <Prose>
        {cover && layout === 'page' && (
          <Cover
            src={meta.thumbnail}
            darkSrc={darkCover}
            layout={meta.coverLayout}
          />
        )}
        <Stack
          as="header"
          gap="16"
          className={styles.header}
          data-prose-wide=""
        >
          <Text as="span" variant="monoSm" tone="tertiary">
            <time dateTime={meta.period.start}>
              {formatPeriod(meta.period)}
            </time>
            {/* 초안은 개발 서버에서만 렌더링된다 */}
            {meta.draft && <span className={styles.draft}>초안</span>}
          </Text>
          {layout === 'page' && (
            <Heading level={1} variant="headingLg">
              {meta.title}
            </Heading>
          )}
          <Text variant="bodyLg" tone="secondary">
            {meta.summary}
          </Text>
          <dl className={styles.facts}>
            {meta.role && (
              <div className={styles.fact}>
                <Text as="dt" variant="caption" tone="tertiary">
                  역할
                </Text>
                <Text as="dd" variant="bodyMd">
                  {meta.role}
                </Text>
              </div>
            )}
            <div className={styles.fact}>
              <Text as="dt" variant="caption" tone="tertiary">
                기술
              </Text>
              <dd>
                <ul className={styles.tags}>
                  {meta.tags.map((tag) => (
                    <Tag as="li" key={tag} size="sm">
                      {tag}
                    </Tag>
                  ))}
                </ul>
              </dd>
            </div>
            {meta.links.length > 0 && (
              <div className={styles.fact}>
                <Text as="dt" variant="caption" tone="tertiary">
                  링크
                </Text>
                <dd>
                  <ul className={styles.links}>
                    {meta.links.map((link) => (
                      <li key={link.url}>
                        <TagLink href={link.url} size="sm">
                          {link.label}
                          <span aria-hidden="true">→</span>
                        </TagLink>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </Stack>
        {children}
      </Prose>
    </article>
  );
}
