import type { Metadata } from 'next';
import { siteMeta } from '@/constants/siteMeta';
import { Section } from '@/components/atoms/Section/Section';
import { Container } from '@/components/atoms/Container/Container';
import { Heading } from '@/components/atoms/Heading/Heading';
import { Spacer } from '@/components/atoms/Spacer/Spacer';
import { Divider } from '@/components/atoms/Divider/Divider';
import { Catch } from '@/components/atoms/Catch/Catch';
import {
  SplitColumns,
  SplitColumnsFirst,
  SplitColumnsSecond,
} from '@/components/molecules/SplitColumns/SplitColumns';
import { Hero } from '@/components/organisms/Hero/Hero';
import { Introduction } from '@/components/organisms/Introduction/Introduction';
import { CeoSignature } from '@/components/organisms/CeoSignature/CeoSignature';
import { CompanyProfile } from '@/components/organisms/CompanyProfile/CompanyProfile';
import { Access } from '@/components/organisms/Access/Access';
import { ContactCta } from '@/components/organisms/ContactCta/ContactCta';

export default function About() {
  return (
    <>
      <Hero
        heading="会社情報"
        subHeading={
          <>
            ご寺院さまの運営を幅広く支えるため、
            <wbr />
            業務に寄り添ったサービスとサポートを提供しています。
          </>
        }
        page="about"
      />

      <Section>
        <Container>
          <SplitColumns>
            <SplitColumnsFirst>
              <Heading>代表メッセージ</Heading>

              <Spacer size="md" />

              <Catch>
                ユーザーさまの
                <br />
                信頼に応えられる
                <br />
                サービスを。
              </Catch>
            </SplitColumnsFirst>

            <SplitColumnsSecond>
              <Introduction>
                <p>
                  当社は、寺院向けシステムの販売、導入指導、サポートを行っております。
                </p>

                <p>
                  かつては株式会社エクシオテック（旧
                  大東工業株式会社）の指定販売店として「寺院エキスパート」を取り扱っておりましたが、現在は株式会社フィンチジャパンが提供する「青藍システム496」（寺院エキスパートと高い互換性を持つ寺院向けシステム）を取り扱っております。
                </p>

                <p>
                  IT業界を取り巻く環境は日々変化しています。
                  <br />
                  そんな中、当社はメーカーや販売店、ユーザーさまのご要望を反映し、改善を重ねてまいりました。
                </p>

                <p>
                  今後も、ユーザーさまの信頼に応えられるサービス提供に努めてまいります。
                </p>
              </Introduction>

              <Spacer size="md" />

              <Divider color="subLight" />

              <Spacer size="xs" />

              <CeoSignature />
            </SplitColumnsSecond>
          </SplitColumns>
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading>会社概要</Heading>
          <Spacer size="md" />
          <Divider />
          <CompanyProfile />
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading>アクセス</Heading>
          <Spacer size="sm" />
          <Access />
        </Container>
      </Section>

      <Section>
        <Container>
          <ContactCta />
        </Container>
      </Section>
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const pageTitle = '会社情報';
  const description =
    '当社は株式会社エクシオテック（旧 大東工業株式会社）の指定販売店として、寺院用ソフト「青藍システム496」の販売、導入指導、サポートを行っています。';
  const url = `${siteMeta.siteUrl}about/`;

  return {
    title: {
      default: pageTitle,
      template: `%s - ${siteMeta.siteTitle}`,
    },
    description,
    openGraph: {
      description,
      url,
      siteName: siteMeta.siteTitle,
      locale: siteMeta.siteLocale,
      type: 'website',
    },
    alternates: {
      canonical: url,
    },
  };
}
