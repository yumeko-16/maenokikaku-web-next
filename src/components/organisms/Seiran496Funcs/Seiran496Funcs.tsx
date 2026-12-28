'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/atoms/Container/Container';
import { Section } from '@/components/atoms/Section/Section';
import styles from './Seiran496Funcs.module.scss';

type FeatureImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type Feature = {
  wide?: boolean;
  image: FeatureImage;
  caption: string;
  checks: string[];
};

type FuncCategory = {
  id: string;
  num: string;
  enLabel: string;
  title: string;
  features: Feature[];
};

export function Seiran496Funcs() {
  const [zoomImage, setZoomImage] = useState<FeatureImage | null>(null);
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const navLinksRef = useRef(new Map<string, HTMLAnchorElement>());

  useEffect(() => {
    if (!zoomImage) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomImage(null);
        lastTriggerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [zoomImage]);

  const closeZoom = () => {
    setZoomImage(null);
    lastTriggerRef.current?.focus();
  };

  useEffect(() => {
    const sectionToId = new Map<Element, string>();
    for (const category of CATEGORIES) {
      const section = document.getElementById(category.id);
      if (section) sectionToId.set(section, category.id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) return;

        const id = sectionToId.get(visible.target);
        if (id) setActiveId(id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    sectionToId.forEach((_, section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    navLinksRef.current
      .get(activeId)
      ?.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
        block: 'nearest',
      });
  }, [activeId]);

  return (
    <>
      <nav className={styles.nav} aria-label="機能一覧">
        <Container>
          <ul className={styles.navList}>
            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <a
                  ref={(el) => {
                    if (el) navLinksRef.current.set(category.id, el);
                  }}
                  className={styles.navLink}
                  href={`#${category.id}`}
                  data-active={activeId === category.id}
                >
                  <b>{category.num}</b>
                  {category.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {CATEGORIES.map((category, index) => (
        <div key={category.id} id={category.id} className={styles.section}>
          <Section variant={index % 2 === 1 ? 'alternate' : undefined}>
            <Container>
              <div className={styles.head}>
                <span className={styles.num}>{category.num}</span>
                <h2 className={styles.title}>
                  <small>{category.enLabel}</small>
                  {category.title}
                </h2>
              </div>

              <ul className={styles.featureList}>
                {category.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className={styles.feature}
                    data-wide={feature.wide}
                  >
                    <button
                      type="button"
                      className={styles.featureImg}
                      onClick={(event) => {
                        lastTriggerRef.current = event.currentTarget;
                        setZoomImage(feature.image);
                      }}
                      aria-label={`${feature.caption}を拡大表示`}
                    >
                      <Image
                        src={feature.image.src}
                        alt={feature.image.alt}
                        width={feature.image.width}
                        height={feature.image.height}
                        loading="lazy"
                      />
                      <span className={styles.zoom} aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="11" cy="11" r="7" />
                          <path d="M20 20l-3.5-3.5M11 8v6M8 11h6" />
                        </svg>
                      </span>
                    </button>

                    <div className={styles.body}>
                      <p className={styles.caption}>{feature.caption}</p>
                      <ul className={styles.checkList}>
                        {feature.checks.map((check, checkIndex) => (
                          <li key={checkIndex}>{check}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            </Container>
          </Section>
        </div>
      ))}

      {zoomImage && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeZoom();
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.lightboxClose}
            onClick={closeZoom}
            aria-label="閉じる"
          >
            &times;
          </button>

          <Image
            className={styles.lightboxImg}
            src={zoomImage.src}
            alt={zoomImage.alt}
            width={zoomImage.width}
            height={zoomImage.height}
          />

          <p className={styles.lightboxCaption}>{zoomImage.alt}</p>
        </div>
      )}
    </>
  );
}

const CATEGORIES: FuncCategory[] = [
  {
    id: 'member',
    num: '01',
    enLabel: 'Member',
    title: '檀家管理',
    features: [
      {
        wide: true,
        image: {
          src: '/images/seiran496/temple_member_registry.webp',
          alt: '檀家台帳画面',
          width: 840,
          height: 544,
        },
        caption: '檀家台帳画面',
        checks: [
          '檀家台帳で「戸主情報」「準戸主」「家族」「過去帳」「日記」「行事」「回忌」「入金」「墓地」を一元管理。',
          '檀家情報の検索・登録・修正・削除が可能。',
        ],
      },
      {
        wide: true,
        image: {
          src: '/images/seiran496/display_magnification_setting.webp',
          alt: '表示倍率の設定画面',
          width: 539,
          height: 305,
        },
        caption: '表示倍率の設定画面',
        checks: ['画面文字を拡大・縮小して見やすく調整可能。'],
      },
    ],
  },
  {
    id: 'income',
    num: '02',
    enLabel: 'Accounting',
    title: '収支計算',
    features: [
      {
        wide: true,
        image: {
          src: '/images/seiran496/income_expense_menu.webp',
          alt: '収支計算メニュー画面',
          width: 655,
          height: 443,
        },
        caption: '収支計算メニュー画面',
        checks: [
          '家計簿方式で簡単に入力。',
          'データ入力期間は最大18ヶ月まで拡張。',
          '檀家管理と連動して効率化。',
        ],
      },
      {
        image: {
          src: '/images/seiran496/income_expense_preview.webp',
          alt: '収支計算書 印刷プレビュー画面',
          width: 1024,
          height: 460,
        },
        caption: '収支計算書 印刷プレビュー画面',
        checks: ['宗教法人向けに対応した帳票を出力。'],
      },
      {
        image: {
          src: '/images/seiran496/income_expense_calculation.webp',
          alt: '収支計算書画面',
          width: 759,
          height: 649,
        },
        caption: '収支計算書画面',
        checks: ['収支計算書の書式をカスタマイズ可能。'],
      },
    ],
  },
  {
    id: 'payment',
    num: '03',
    enLabel: 'Payment',
    title: '入金管理',
    features: [
      {
        wide: true,
        image: {
          src: '/images/seiran496/payment_management_menu.webp',
          alt: '入金管理メニュー画面',
          width: 762,
          height: 517,
        },
        caption: '入金管理メニュー画面',
        checks: [
          '家計簿方式で簡単に入力。',
          'データ入力期間は最大18ヶ月まで拡張。',
          '収支計算と連動して効率化。',
        ],
      },
      {
        image: {
          src: '/images/seiran496/payment_registration.webp',
          alt: '入金データ登録画面',
          width: 525,
          height: 475,
        },
        caption: '入金データ登録画面',
        checks: ['導入年度以前のデータも入力可能。'],
      },
      {
        image: {
          src: '/images/seiran496/payment_notice_list.webp',
          alt: '案内発行（控え）画面',
          width: 879,
          height: 669,
        },
        caption: '案内発行（控え）画面',
        checks: ['各種案内を発行可能。'],
      },
      {
        image: {
          src: '/images/seiran496/multiyear_search.webp',
          alt: '多年度検索個別集計画面',
          width: 915,
          height: 696,
        },
        caption: '多年度検索個別集計画面',
        checks: ['多年度集計で入金履歴を参照可能。'],
      },
      {
        image: {
          src: '/images/seiran496/receipt_issued.webp',
          alt: '領収書発行画面',
          width: 724,
          height: 1804,
        },
        caption: '領収書発行画面',
        checks: ['領収書を発行可能。'],
      },
    ],
  },
  {
    id: 'postal',
    num: '04',
    enLabel: 'Postal transfer',
    title: '郵便振替',
    features: [
      {
        wide: true,
        image: {
          src: '/images/seiran496/postal_transfer_menu.webp',
          alt: '郵便振替メニュー画面',
          width: 651,
          height: 445,
        },
        caption: '郵便振替メニュー画面',
        checks: [
          '自由に編集できる書式作成機能。',
          '檀家管理と連動。',
          '入金管理と連動（会費・寄付情報を参照可能）。',
        ],
      },
      {
        image: {
          src: '/images/seiran496/postal_transfer_printing.webp',
          alt: '書式選択画面',
          width: 1024,
          height: 1300,
        },
        caption: '書式選択画面',
        checks: [
          '郵便振替用紙（郵政公社配布）およびA4単票用紙に対応。',
          '印刷対象者を保存して再利用可能。',
        ],
      },
      {
        image: {
          src: '/images/seiran496/print_target_list.webp',
          alt: '対象者一覧画面',
          width: 675,
          height: 456,
        },
        caption: '対象者一覧画面',
        checks: ['条件設定で任意の印刷対象者を選択可能。'],
      },
    ],
  },
  {
    id: 'dharma',
    num: '05',
    enLabel: 'Dharma name',
    title: '戒名作成',
    features: [
      {
        wide: true,
        image: {
          src: '/images/seiran496/dharma_name_menu.webp',
          alt: '戒名作成メニュー画面',
          width: 655,
          height: 443,
        },
        caption: '戒名作成メニュー画面',
        checks: ['50,000語の二字熟字辞書機能で全宗派に対応。'],
      },
      {
        wide: true,
        image: {
          src: '/images/seiran496/dharma_name_create.webp',
          alt: '戒名入力画面',
          width: 762,
          height: 1340,
        },
        caption: '戒名入力画面',
        checks: [
          '作成した法名・戒名を過去帳へコピー可能。',
          '平仄・重複戒名・適合性などの評価機能が充実。',
          '対句・性格・趣味・季節なども考慮。',
        ],
      },
    ],
  },
  {
    id: 'sutra',
    num: '06',
    enLabel: 'Tanagyo',
    title: '棚経管理',
    features: [
      {
        wide: true,
        image: {
          src: '/images/seiran496/shelf_sutra.webp',
          alt: '棚経管理メニュー画面',
          width: 655,
          height: 443,
        },
        caption: '棚経管理メニュー画面',
        checks: ['お盆棚経・お彼岸廻りの行動予定表を作成。'],
      },
      {
        wide: true,
        image: {
          src: '/images/seiran496/shelf_sutra_output.webp',
          alt: '入力状況の確認画面',
          width: 1024,
          height: 1335,
        },
        caption: '入力状況の確認画面',
        checks: [
          '僧侶を最大99人まで登録・管理可能。',
          '檀信徒をカナ順で並べた予定表を出力。',
          '檀信徒への案内に日付・順番・予定時間を出力可能。',
          '檀信徒へのラベルを出力可能。',
        ],
      },
    ],
  },
];
