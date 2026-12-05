import type { ReactNode } from 'react';
import styles from './Section.module.scss';

type Props = {
  variant?: 'alternate' | 'main';
  children: ReactNode;
};

export function Section({ variant, children }: Props) {
  return (
    <section className={styles.root} data-variant={variant}>
      {children}
    </section>
  );
}
