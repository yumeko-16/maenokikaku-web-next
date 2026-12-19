import styles from './CompanyProfile.module.scss';

export function CompanyProfile() {
  return (
    <dl>
      {COMPANY_INFO.map(({ label, content }) => (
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

const COMPANY_INFO = [
  {
    label: '会社名',
    content: '株式会社前野企画',
  },
  {
    label: '代表者',
    content: '代表取締役社長　前野 太',
  },
  {
    label: '所在地',
    content: (
      <>
        〒350-0405
        <br />
        埼玉県入間郡越生町津久根672-4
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
            <a className={styles.link} href="tel:09026793570">
              090-2679-3570
            </a>
          </dd>
        </div>

        <div className={styles.gridContainer}>
          <dt className={styles.contactTerm}>FAX</dt>
          <dd>049-292-5186</dd>
        </div>

        <div className={styles.gridContainer}>
          <dt className={styles.contactTerm}>MAIL</dt>
          <dd>
            <a
              className={styles.link}
              href="mailto:maenokikaku@email.plala.or.jp"
            >
              maenokikaku@email.plala.or.jp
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
