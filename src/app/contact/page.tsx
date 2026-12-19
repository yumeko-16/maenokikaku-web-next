import type { Metadata } from 'next';
import { siteMeta } from '@/constants/siteMeta';
import { Section } from '@/components/atoms/Section/Section';
import { Container } from '@/components/atoms/Container/Container';
import { Heading } from '@/components/atoms/Heading/Heading';
import { Spacer } from '@/components/atoms/Spacer/Spacer';
import { Hero } from '@/components/organisms/Hero/Hero';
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
          <Heading>メールフォーム</Heading>
          <Spacer size="sm" />
          <MailForm />
        </Container>
      </Section>
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const pageTitle = 'お問い合わせ';
  const description =
    '寺院管理ソフト「寺院エキスパートシステム」の導入やサポートに関するお問い合わせはこちら。檀家管理や塔婆印刷など、多彩な機能についてお気軽にご相談ください。';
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
