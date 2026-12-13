export function CompanyProfile() {
  return (
    <dl>
      {COMPANY_INFO.map(({ label, content }) => (
        <div
          key={label}
          className="grid gap-y-[8] border-b border-b-(--sub-light) py-[22] text-[calc(var(--body)*0.875)] leading-[2] md:grid-cols-[240px_1fr] md:py-[30]"
        >
          <dt className="font-(family-name:--font-mincho) font-medium tracking-[0.1em]">
            {label}
          </dt>
          <dd className="tracking-[0.06em]">{content}</dd>
        </div>
      ))}

      <div className="grid gap-y-[8] border-b border-b-(--sub-light) py-[22] text-[calc(var(--body)*0.875)] leading-[2] md:grid-cols-[240px_1fr] md:py-[30]">
        <dt className="font-(family-name:--font-mincho) font-medium tracking-[0.1em]">
          事業内容
        </dt>
        <dd className="tracking-[0.06em]">
          <ul className="grid gap-x-8 gap-y-2 md:grid-cols-2">
            {BUSINESSES.map((business) => (
              <li
                key={business}
                className="relative ps-[22px] before:absolute before:start-0 before:top-[1em] before:h-px before:w-3 before:bg-(--main)"
              >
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
      <div className="grid gap-1">
        <p>
          <span className="inline-block min-w-[4em] font-(family-name:--font-en) font-semibold tracking-[0.1em] text-(--sub)">
            TEL
          </span>
          <a href="tel:09026793570" className="border-b border-b-(--sub-light)">
            090-2679-3570
          </a>
        </p>

        <p>
          <span className="inline-block min-w-[4em] font-(family-name:--font-en) font-semibold tracking-[0.1em] text-(--sub)">
            FAX
          </span>
          049-292-5186
        </p>

        <p>
          <span className="inline-block min-w-[4em] font-(family-name:--font-en) font-semibold tracking-[0.1em] text-(--sub)">
            MAIL
          </span>
          <a
            href="mailto:maenokikaku@email.plala.or.jp"
            className="border-b border-b-(--sub-light)"
          >
            maenokikaku@email.plala.or.jp
          </a>
        </p>
      </div>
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
