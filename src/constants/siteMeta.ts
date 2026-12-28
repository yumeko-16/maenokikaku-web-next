import { COMPANY_INFO } from './companyInfo';

export const siteMeta = {
  siteTitle: COMPANY_INFO.name,
  siteDesc: `${COMPANY_INFO.name}は、寺院運営の課題をシステムで支援する「寺院エキスパートシステム」をはじめ、業務効率化やデータ管理など、寺院管理のあらゆる課題を解決します。`,
  siteUrl: 'https://maenokikaku.co.jp/',
  siteLocale: 'ja_JP',
  siteType: 'website',
} as const;
