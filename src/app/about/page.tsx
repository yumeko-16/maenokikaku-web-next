import type { Metadata } from 'next';
import { siteMeta } from '@/constants/siteMeta';
import { Hero } from '@/components/Hero/Hero';
import { Section } from '@/components/Section/Section';
import { Container } from '@/components/Container/Container';
import {
  SplitColumns,
  SplitColumnsFirst,
  SplitColumnsSecond,
} from '@/components/SplitColumns/SplitColumns';
import { Heading } from '@/components/Heading/Heading';
import { Spacer } from '@/components/Spacer/Spacer';
import { CEOMessage } from '@/components/CEOMessage/CEOMessage';
import { CompanyProfile } from '@/components/CompanyProfile/CompanyProfile';
import { Access } from '@/components/Access/Access';
import { ContactCta } from '@/components/ContactCta/ContactCta';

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
            </SplitColumnsFirst>

            <SplitColumnsSecond>
              <CEOMessage />
            </SplitColumnsSecond>
          </SplitColumns>
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading>会社概要</Heading>
          <Spacer size="sm" />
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
