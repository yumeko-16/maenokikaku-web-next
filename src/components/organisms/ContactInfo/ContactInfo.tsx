import Link from 'next/link';
import { COMPANY_INFO } from '@/constants/companyInfo';
import styles from './ContactInfo.module.scss';

export function ContactInfo() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.box}>
        <p className={styles.label}>お電話からのご相談はこちら</p>
        <Link
          className={styles.tel}
          href={`tel:${COMPANY_INFO.tel.replace(/-/g, '')}`}
        >
          {COMPANY_INFO.tel}
        </Link>
        <p className={styles.fax}>
          <span className={styles.faxLabel}>FAX</span>
          {COMPANY_INFO.fax}
        </p>
      </div>

      <p className={styles.note}>
        寺院管理ソフトの導入・乗り換えのご相談、
        <wbr />
        寺務支援や各種機器のサポートなど、
        <br />
        どのようなことでもお気軽にご相談ください。
      </p>
    </div>
  );
}
