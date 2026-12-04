import Image from 'next/image';

import styles from './BrandIcon.module.css';

/** 사이트 아이콘(웃는 커서). 파비콘과 같은 그림이다. 장식이라 숨긴다 */
export function BrandIcon() {
  return (
    <Image
      src="/brand/cursor-icon.png"
      alt=""
      aria-hidden="true"
      width={28}
      height={28}
      className={styles.root}
      priority
    />
  );
}
