import type { ReactNode } from 'react';
import styles from './ImageStack.module.scss';

type Props = {
  children: ReactNode;
};

export function ImageStack({ children }: Props) {
  return <div className={styles.container}>{children}</div>;
}

export function ImageStackMain({ children }: Props) {
  return <figure className={styles.main}>{children}</figure>;
}

export function ImageStackSub({ children }: Props) {
  return <figure className={styles.sub}>{children}</figure>;
}
