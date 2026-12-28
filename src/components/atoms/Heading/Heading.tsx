import type { ReactNode } from 'react';
import styles from './Heading.module.scss';

type Props = {
  variant?: 'white';
  size?: 'small';
  children: ReactNode;
};

export function Heading({ variant, size, children }: Props) {
  return (
    <h2 className={styles.heading} data-variant={variant} data-size={size}>
      {children}
    </h2>
  );
}
