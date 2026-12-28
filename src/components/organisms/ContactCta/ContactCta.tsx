import Link from 'next/link';
import { COMPANY_INFO } from '@/constants/companyInfo';
import { Spacer } from '@/components/atoms/Spacer/Spacer';
import { Lead } from '@/components/atoms/Lead/Lead';
import styles from './ContactCta.module.scss';

export function ContactCta() {
  return (
    <div className={styles.frame}>
      <div>
        <h2 className={styles.heading}>お問い合わせ</h2>

        <Spacer size="xs" />

        <Lead>
          <p>
            サービスに関するお問い合わせは、
            <wbr />
            お電話またはメールフォームで承っております。
            <br />
            お悩みやご相談は、
            <wbr />
            いつでもお気軽にお問い合わせください。
          </p>
        </Lead>
      </div>

      <div className={styles.actions}>
        <Link
          className={styles.link}
          href={`tel:${COMPANY_INFO.tel.replace(/-/g, '')}`}
        >
          <span className={styles.gridContainer}>
            <small className={styles.label}>お電話からのご相談はこちら</small>
            <span className={styles.tel}>{COMPANY_INFO.tel}</span>
          </span>
        </Link>

        <Link className={styles.link} href="/contact/">
          <span className={styles.gridContainer}>
            <small className={styles.label}>フォームからのご相談はこちら</small>
            <strong className={styles.text}>
              メールフォームで
              <wbr />
              お問い合わせ
            </strong>
          </span>
        </Link>
      </div>
    </div>
  );
}
