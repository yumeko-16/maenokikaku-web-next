import type { ReactNode } from 'react';
import styles from './Catch.module.scss';

type Props = {
  children: ReactNode;
};

export function Catch({ children }: Props) {
  return <p className={styles.paragraph}>{children}</p>;
}
