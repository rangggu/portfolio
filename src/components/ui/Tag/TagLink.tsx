import type { ComponentPropsWithoutRef, Ref } from 'react';
import NextLink from 'next/link';
import { resolveLinkAttributes } from '@/lib/link/linkAttributes';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import type { TagStyleProps } from './Tag';
import styles from './Tag.module.css';

interface TagLinkProps extends ComponentPropsWithoutRef<'a'>, TagStyleProps {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
}

/** 링크인 칩. Tag와 같은 모양이고 기본은 outlined (글·바깥 링크) */
export function TagLink({
  href,
  variant = 'outlined',
  tone = 'neutral',
  size = 'md',
  rel,
  target,
  className,
  children,
  ...props
}: TagLinkProps) {
  const rootClassName = className
    ? `${styles.root} ${styles.link} ${className}`
    : `${styles.root} ${styles.link}`;
  const linkAttributes = resolveLinkAttributes(href, { rel, target });
  const opensNewTab = linkAttributes.target === '_blank';

  return (
    <NextLink
      href={href}
      className={rootClassName}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      {...props}
      {...linkAttributes}
    >
      {children}
      {opensNewTab && <VisuallyHidden> (새 탭에서 열림)</VisuallyHidden>}
    </NextLink>
  );
}
