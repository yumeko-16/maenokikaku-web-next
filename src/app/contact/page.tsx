import type { Metadata } from 'next';
import { siteMeta } from '@/constants/siteMeta';
import { Section } from '@/components/atoms/Section/Section';
import { Container } from '@/components/atoms/Container/Container';
import { Heading } from '@/components/atoms/Heading/Heading';
import { Spacer } from '@/components/atoms/Spacer/Spacer';
import { Divider } from '@/components/atoms/Divider/Divider';
import {
  SplitColumns,
  SplitColumnsFirst,
  SplitColumnsSecond,
} from '@/components/molecules/SplitColumns/SplitColumns';
import { Hero } from '@/components/organisms/Hero/Hero';
import { ContactInfo } from '@/components/organisms/ContactInfo/ContactInfo';
import { MailForm } from '@/components/organisms/MailForm/MailForm';

export default function Contact() {
  return (
    <>
      <Hero
        heading="お問い合わせ"
        subHeading={
          <>
            サービスに関するお問い合わせは、お電話またはメールフォームで承っております。
            <br />
            お悩みやご相談は、いつでもお気軽にお問い合わせください。
          </>
        }
        page="contact"
      />

      <Section>
        <Container>
          <SplitColumns firstFlex={2} secondFlex={5}>
            <SplitColumnsFirst>
              <ContactInfo />
            </SplitColumnsFirst>

            <SplitColumnsSecond>
              <Heading size="small">メールフォーム</Heading>
              <Spacer size="xs" />
              <Divider />
              <MailForm />
            </SplitColumnsSecond>
          </SplitColumns>
        </Container>
      </Section>
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const pageTitle = 'お問い合わせ';
  const description = `${siteMeta.siteTitle}へのお問い合わせはこちら。寺院管理ソフト「青藍システム496」や寺務支援などのご相談を、お電話またはメールフォームで承っております。`;
  const url = `${siteMeta.siteUrl}contact/`;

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
