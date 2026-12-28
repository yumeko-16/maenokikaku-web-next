import Image from 'next/image';
import { Section } from '@/components/atoms/Section/Section';
import { Container } from '@/components/atoms/Container/Container';
import { Heading } from '@/components/atoms/Heading/Heading';
import { Lead } from '@/components/atoms/Lead/Lead';
import { Spacer } from '@/components/atoms/Spacer/Spacer';
import { Divider } from '@/components/atoms/Divider/Divider';
import { ArrowLink } from '@/components/atoms/ArrowLink/ArrowLink';
import { SolutionMessage } from '@/components/atoms/SolutionMessage/SolutionMessage';
import { Marquee } from '@/components/atoms/Marquee/Marquee';
import {
  SplitColumns,
  SplitColumnsFirst,
  SplitColumnsSecond,
} from '@/components/molecules/SplitColumns/SplitColumns';
import { LinksContainer } from '@/components/molecules/LinksContainer/LinksContainer';
import {
  ImageStack,
  ImageStackMain,
  ImageStackSub,
} from '@/components/molecules/ImageStack/ImageStack';
import { Seiran496Feature } from '@/components/molecules/Seiran496Feature/Seiran496Feature';
import { Hero } from '@/components/organisms/Hero/Hero';
import { Introduction } from '@/components/organisms/Introduction/Introduction';
import { Problems } from '@/components/organisms/Problems/Problems';
import { Seiran496Points } from '@/components/organisms/Seiran496Points/Seiran496Points';
import { ServiceCards } from '@/components/organisms/ServiceCards/ServiceCards';
import { Steps } from '@/components/organisms/Steps/Steps';
import { ContactCta } from '@/components/organisms/ContactCta/ContactCta';

export default function Home() {
  return (
    <>
      <Hero
        heading={
          <>
            寺院管理の課題を、
            <br />
            前野企画が解決します。
          </>
        }
        subHeading={
          <>
            Solving temple management
            <br />
            with sincere support.
          </>
        }
        page="home"
        hasEnglish
      />

      <Section>
        <Container>
          <SplitColumns>
            <SplitColumnsFirst>
              <Heading>
                ご寺院さまの運営を、
                <wbr />
                仕組みで支える。
              </Heading>
            </SplitColumnsFirst>
            <SplitColumnsSecond>
              <Introduction>
                <p>
                  当社は、ご寺院さまの運営を支援する
                  <wbr />
                  寺院管理ソフトを提供しています。
                </p>

                <p>
                  檀家管理から法要・棚経管理まで、
                  <br />
                  日常業務の効率化を幅広く
                  <wbr />
                  サポートいたします。
                </p>

                <h3>
                  寺院管理の課題を
                  <br />
                  <em>前野企画</em>
                  が解決します。
                </h3>
              </Introduction>

              <Spacer size="sm" />
              <LinksContainer>
                <ArrowLink href="/expert/" text="青藍システム496を見る" />
                <ArrowLink href="/about/" text="会社情報" />
              </LinksContainer>
            </SplitColumnsSecond>
          </SplitColumns>
        </Container>
      </Section>

      <Section variant="alternate">
        <Container>
          <SplitColumns>
            <SplitColumnsFirst>
              <ImageStack>
                <ImageStackMain>
                  <Image
                    src="/images/sando.webp"
                    width="1600"
                    height="1067"
                    alt="寺院へと続く参道"
                    loading="lazy"
                  />
                </ImageStackMain>
                <ImageStackSub>
                  <Image
                    src="/images/roof.webp"
                    width="2400"
                    height="1600"
                    alt="寺院の屋根"
                    loading="lazy"
                  />
                </ImageStackSub>
              </ImageStack>
            </SplitColumnsFirst>
            <SplitColumnsSecond>
              <Heading>
                寺院管理で、
                <br />
                こんな課題に
                <br />
                直面していませんか？
              </Heading>
              <Spacer size="md" />
              <Divider />
              <Problems />
            </SplitColumnsSecond>
          </SplitColumns>
          <Spacer size="xl" />
          <Divider orientation="vertical" />
          <Spacer size="sm" />
          <SolutionMessage />
        </Container>
      </Section>

      <Section>
        <Container>
          <SplitColumns>
            <SplitColumnsFirst>
              <Seiran496Feature />
            </SplitColumnsFirst>
            <SplitColumnsSecond>
              <Heading>青藍システム496</Heading>
              <Spacer size="xs" />
              <Lead>
                <p>寺院エキスパートと高い互換性を持つ寺院管理ソフト</p>
              </Lead>
              <Spacer size="xs" />
              <Seiran496Points />
              <Spacer size="sm" />
              <ArrowLink href="/expert/" text="もっと詳しく" />
            </SplitColumnsSecond>
          </SplitColumns>
        </Container>
      </Section>

      <Marquee />

      <Section>
        <Container>
          <SplitColumns>
            <SplitColumnsFirst>
              <Heading>当社サービスのご案内</Heading>
            </SplitColumnsFirst>

            <SplitColumnsSecond>
              <Lead>
                <p>
                  当社は青藍システム496に加え、
                  <wbr />
                  ご寺院さまの業務をサポートする幅広いサービスをご用意しています。
                </p>
              </Lead>
            </SplitColumnsSecond>
          </SplitColumns>
          <Spacer size="sm" />
          <ServiceCards />
        </Container>
      </Section>

      <Section variant="main">
        <Container>
          <Heading variant="white">お取引のステップ</Heading>
          <Spacer size="xs" />
          <Lead>
            <p>
              お問い合わせからご契約まで、
              <wbr />
              丁寧にご案内いたします。
            </p>
          </Lead>
          <Spacer size="lg" />
          <Steps />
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
