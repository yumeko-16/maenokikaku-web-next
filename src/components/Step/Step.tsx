import type { ReactNode } from 'react';
import { Spacer } from '@/components/atoms/Spacer/Spacer';
import styles from './Step.module.scss';

type Props = {
  number: string;
  heading: ReactNode;
  description: ReactNode;
};

export function Step({ number, heading, description }: Props) {
  return (
    <li className={styles.item}>
      <p className={styles.stepNumber}>
        <span>STEP</span>
        <em>{number}</em>
      </p>

      <Spacer size="xs" />

      <h3 className={styles.heading}>{heading}</h3>

      <Spacer size="xs" />

      <p className={styles.text}>{description}</p>
    </li>
  );
}
