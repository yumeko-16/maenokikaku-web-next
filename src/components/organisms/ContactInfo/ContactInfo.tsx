import Link from 'next/link';
import styles from './ContactInfo.module.scss';

export function ContactInfo() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.box}>
        <p className={styles.label}>お電話からのご相談はこちら</p>
        <Link className={styles.tel} href="tel:09026793570">
          090-2679-3570
        </Link>
        <p className={styles.fax}>
          <span className={styles.faxLabel}>FAX</span>
          049-292-5186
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
