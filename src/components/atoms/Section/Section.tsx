import type { ReactNode } from 'react';
import styles from './Section.module.scss';

type Props = {
  id?: string;
  variant?: 'alternate' | 'main';
  children: ReactNode;
};

export function Section({ id, variant, children }: Props) {
  return (
    <section id={id} className={styles.root} data-variant={variant}>
      {children}
    </section>
  );
}
