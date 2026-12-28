import { Step } from '@/components/molecules/Step/Step';
import styles from './Steps.module.scss';

export function Steps() {
  return (
    <ol className={styles.list}>
      {STEPS.map((step) => (
        <Step
          key={step.id}
          number={step.number}
          heading={step.heading}
          description={step.description}
        />
      ))}
    </ol>
  );
}

const STEPS = [
  {
    id: 'contact',
    number: '01',
    heading: 'お問い合わせ',
    description: (
      <>
        お問い合わせフォーム
        <wbr />
        または お電話で、
        <wbr />
        お悩みをご相談ください。
      </>
    ),
  },
  {
    id: 'investigation',
    number: '02',
    heading: '調査',
    description: 'ご相談内容を当社で確認いたします。',
  },
  {
    id: 'proposal',
    number: '03',
    heading: 'ご提案',
    description: (
      <>
        お客様のご相談内容に沿った最適な
        <wbr />
        ご提案をいたします。
      </>
    ),
  },
  {
    id: 'application',
    number: '04',
    heading: (
      <>
        お申し込み／
        <wbr />
        ご契約
      </>
    ),
    description: (
      <>
        仕様やお見積りにご納得いただいた上で、
        <wbr />
        お申し込み・ご契約いただきます。
      </>
    ),
  },
];
