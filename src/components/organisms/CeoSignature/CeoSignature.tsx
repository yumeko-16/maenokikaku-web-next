import { COMPANY_INFO } from '@/constants/companyInfo';
import styles from './CeoSignature.module.scss';

export function CeoSignature() {
  return (
    <p className={styles.root}>
      <span className={styles.role}>
        {COMPANY_INFO.name}　{COMPANY_INFO.representativeTitle}
      </span>
      <strong className={styles.name}>{COMPANY_INFO.representativeName}</strong>
    </p>
  );
}
