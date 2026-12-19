import type { ReactNode } from 'react';
import styles from './Container.module.scss';

type Props = {
  large?: boolean;
  children: ReactNode;
};

export function Container({ large = false, children }: Props) {
  return (
    <div className={large ? styles.large : styles.default}>{children}</div>
  );
}
