import { ServiceCard } from '@/components/molecules/ServiceCard/ServiceCard';
import styles from './ServiceCards.module.scss';

export function ServiceCards() {
  return (
    <div className={styles.root}>
      {services.map((service) => (
        <ServiceCard key={service.number} {...service} />
      ))}
    </div>
  );
}

const services = [
  {
    image: {
      src: '/images/zazen.webp',
      width: 2400,
      height: 1600,
    },
    number: '01',
    kanji: '寺務',
    heading: '寺務支援',
    description:
      '寺院用パソコンソフトの運用指導・メンテナンスのほか、檀信徒管理や経理事務、行事案内などの事務処理をサポートします。',
    delay: 0,
  },
  {
    image: {
      src: '/images/karesansui.webp',
      width: 1600,
      height: 1143,
    },
    number: '02',
    kanji: '図面',
    heading: '墓地図制作',
    description: '墓地図面の有無に関わらず、電子図面を作成いたします。',
    delay: 0.08,
  },
  {
    image: {
      src: '/images/shoji.webp',
      width: 2400,
      height: 1600,
    },
    number: '03',
    kanji: '和綴',
    heading: '過去帳和綴じ制作',
    description:
      '寺院に所属する檀家の戒名（法号・法名）、俗名、死亡年月日、享年などを記録した帳簿を作成します。',
    delay: 0.16,
  },
  {
    image: {
      src: '/images/teien.webp',
      width: 1000,
      height: 1500,
    },
    number: '04',
    kanji: '塔婆',
    heading: '塔婆システムサポート',
    description:
      '誰でも簡単に塔婆に印刷できるユーティリティソフトのサポートを行います。塔婆だけでなく、白木位牌や木札のレイアウトにも対応しています。',
    delay: 0.24,
  },
  {
    image: {
      src: '/images/kairo.webp',
      width: 1600,
      height: 1065,
    },
    number: '05',
    kanji: '機器',
    heading: 'コピー（複合機）／パソコン・LANシステム サポート',
    description:
      'コピー（複合機）・パソコン・LANシステムの導入から運用までサポートいたします。',
    delay: 0,
  },
  {
    image: {
      src: '/images/sanmon.webp',
      width: 1600,
      height: 1065,
    },
    number: '06',
    kanji: '防犯',
    heading: '防犯用監視カメラ',
    description: '防犯用監視カメラの導入から運用までサポートいたします。',
    delay: 0.08,
  },
  {
    image: {
      src: '/images/roof.webp',
      width: 2400,
      height: 1600,
    },
    number: '07',
    kanji: '電話',
    heading: 'ビジネスフォン',
    description: 'ビジネスフォンの導入から運用までサポートいたします。',
    delay: 0.16,
  },
  {
    image: {
      src: '/images/sando.webp',
      width: 1600,
      height: 1067,
    },
    number: '08',
    kanji: '制作',
    heading: 'Webサイト制作サポート',
    description: 'Webサイトの制作をおこないます。',
    delay: 0.24,
  },
];
