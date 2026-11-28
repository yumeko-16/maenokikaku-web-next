import type { ReactNode } from 'react';
import styles from './LinksContainer.module.scss';

type Props = {
  children: ReactNode;
};

export default function LinksContainer({ children }: Props) {
  return <div className={styles.wrapper}>{children}</div>;
}
