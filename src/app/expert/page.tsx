import type { Metadata } from 'next';
import { siteMeta } from '@/constants/siteMeta';
import { Section } from '@/components/atoms/Section/Section';
import { Container } from '@/components/atoms/Container/Container';
import { Heading } from '@/components/atoms/Heading/Heading';
import { Spacer } from '@/components/atoms/Spacer/Spacer';
import { Catch } from '@/components/atoms/Catch/Catch';
import {
  SplitColumns,
  SplitColumnsFirst,
  SplitColumnsSecond,
} from '@/components/molecules/SplitColumns/SplitColumns';
import { TagList } from '@/components/molecules/TagList/TagList';
import { Seiran496Feature } from '@/components/molecules/Seiran496Feature/Seiran496Feature';
import { Hero } from '@/components/organisms/Hero/Hero';
import { Introduction } from '@/components/organisms/Introduction/Introduction';
import { Seiran496Features } from '@/components/organisms/Seiran496Features/Seiran496Features';
import { ContactCta } from '@/components/organisms/ContactCta/ContactCta';

export default function Expert() {
  return (
    <>
      <Hero
        heading="青藍システム496"
        subHeading="寺院エキスパートと高い互換性を持つ寺院管理ソフト"
        page="expert"
      />

      <Section>
        <Container>
          <SplitColumns>
            <SplitColumnsFirst>
              <Catch>
                檀家管理から棚経管理まで、
                <br />
                寺務をひとつのシステムで。
              </Catch>

              <Spacer size="sm" />

              <Introduction>
                <p>
                  寺院エキスパートと高い互換性を持つ寺院管理ソフト「青藍システム496」は、檀家管理、入金管理、法名・戒名作成、棚経管理など寺務を効率化する多機能システムです。
                </p>
              </Introduction>

              <Spacer size="sm" />

              <TagList
                tags={[
                  '檀家管理',
                  '収支計算',
                  '入金管理',
                  '郵便振替',
                  '戒名作成',
                  '棚経管理',
                ]}
              />
            </SplitColumnsFirst>

            <SplitColumnsSecond>
              <Seiran496Feature
                variant="single"
                src="/images/seiran496/main.webp"
                alt="青藍システム496のメイン画面"
                width={436}
                height={449}
              />
            </SplitColumnsSecond>
          </SplitColumns>
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading>機能</Heading>
          <Spacer size="sm" />
          <Seiran496Features />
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
  const pageTitle = '青藍システム496';
  const description =
    '寺院管理ソフト「青藍システム496」は檀家管理、入金管理、法名・戒名作成、棚経管理など寺務を効率化する多機能システムです。';
  const url = `${siteMeta.siteUrl}expert/`;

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
