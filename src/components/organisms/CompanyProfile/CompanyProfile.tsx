import { COMPANY_INFO } from '@/constants/companyInfo';
import styles from './CompanyProfile.module.scss';

export function CompanyProfile() {
  return (
    <dl>
      {COMPANY_PROFILE_FIELDS.map(({ label, content }) => (
        <div key={label} className={styles.group}>
          <dt className={styles.term}>{label}</dt>
          <dd className={styles.description}>{content}</dd>
        </div>
      ))}

      <div className={styles.group}>
        <dt className={styles.term}>事業内容</dt>
        <dd className={styles.description}>
          <ul className={styles.list}>
            {BUSINESSES.map((business) => (
              <li key={business} className={styles.item}>
                {business}
              </li>
            ))}
          </ul>
        </dd>
      </div>
    </dl>
  );
}

const COMPANY_PROFILE_FIELDS = [
  {
    label: '会社名',
    content: COMPANY_INFO.name,
  },
  {
    label: '代表者',
    content: `${COMPANY_INFO.representativeTitle}　${COMPANY_INFO.representativeName}`,
  },
  {
    label: '所在地',
    content: (
      <>
        {COMPANY_INFO.postalCode}
        <br />
        {COMPANY_INFO.address}
      </>
    ),
  },
  {
    label: '連絡先',
    content: (
      <dl className={styles.contacts}>
        <div className={styles.gridContainer}>
          <dt className={styles.contactTerm}>TEL</dt>
          <dd>
            <a
              className={styles.link}
              href={`tel:${COMPANY_INFO.tel.replace(/-/g, '')}`}
            >
              {COMPANY_INFO.tel}
            </a>
          </dd>
        </div>

        <div className={styles.gridContainer}>
          <dt className={styles.contactTerm}>FAX</dt>
          <dd>{COMPANY_INFO.fax}</dd>
        </div>

        <div className={styles.gridContainer}>
          <dt className={styles.contactTerm}>MAIL</dt>
          <dd>
            <a className={styles.link} href={`mailto:${COMPANY_INFO.email}`}>
              {COMPANY_INFO.email}
            </a>
          </dd>
        </div>
      </dl>
    ),
  },
];

const BUSINESSES = [
  '寺務支援',
  '墓地図制作',
  '過去帳和綴じ制作',
  '塔婆システムサポート',
  'コピー（複合機）／パソコン・LANシステム サポート',
  '防犯用監視カメラ 導入／運用サポート',
  'Webサイト制作 サポート',
];
