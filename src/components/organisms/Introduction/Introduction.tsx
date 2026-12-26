import type { ReactNode } from 'react';
import styles from './Introduction.module.scss';

type Props = {
  children: ReactNode;
};

export function Introduction({ children }: Props) {
  return <div className={styles.stack}>{children}</div>;
}
