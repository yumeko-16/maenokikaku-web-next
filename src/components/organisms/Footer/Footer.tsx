import Link from 'next/link';
import { NAVIGATION } from '@/constants/navigation';
import { COMPANY_INFO } from '@/constants/companyInfo';
import { Container } from '@/components/atoms/Container/Container';
import { Logo } from '@/components/atoms/Logo/Logo';
import { Copyright } from '@/components/atoms/Copyright/Copyright';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.content}>
          <div className={styles.flexContainer}>
            <div>
              <Logo invertTextColor />

              <address className={styles.address}>
                {COMPANY_INFO.postalCode} {COMPANY_INFO.address}
                <br />
                TEL {COMPANY_INFO.tel} ／ FAX {COMPANY_INFO.fax}
              </address>
            </div>

            <ul className={styles.nav}>
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link className={styles.link} href={item.href}>
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.copyright}>
          <Copyright />
        </div>
      </Container>
    </footer>
  );
}
