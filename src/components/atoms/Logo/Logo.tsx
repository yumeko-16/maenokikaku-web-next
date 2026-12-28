import Link from 'next/link';
import { COMPANY_INFO } from '@/constants/companyInfo';
import styles from './Logo.module.scss';

type Props = {
  invertTextColor?: boolean;
};

export function Logo({ invertTextColor = false }: Props) {
  return (
    <Link className={invertTextColor ? styles.inverted : styles.basic} href="/">
      <span className={styles.ja}>{COMPANY_INFO.name}</span>
      <span className={styles.en}>{COMPANY_INFO.nameEn}</span>
    </Link>
  );
}
