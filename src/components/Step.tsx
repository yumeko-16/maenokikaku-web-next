import type { ReactNode } from 'react';
import { Spacer } from '@/components/atoms/Spacer/Spacer';

type Props = {
  number: string;
  heading: ReactNode;
  description: ReactNode;
};

export function Step({ number, heading, description }: Props) {
  return (
    <li className="border-s border-white/16 py-[26px] ps-[28px] lg:border-s-0 lg:border-t lg:px-[28px] lg:pbs-[40px] lg:pbe-[8px] lg:not-first:border-s lg:first:ps-0">
      <p className="relative flex items-end gap-x-[8] font-(family-name:--font-en) before:absolute before:top-[65%] before:left-[-28] before:block before:aspect-square before:h-auto before:w-[8] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-[50%] before:bg-white lg:before:top-[-40] lg:before:left-0">
        <span className="text-[calc(var(--body)*0.9)] tracking-[0.14em] text-white/60">
          STEP
        </span>
        <em className="text-[calc(var(--body)*2.4)] leading-none tracking-normal text-white not-italic">
          {number}
        </em>
      </p>

      <Spacer size="xs" />

      <h3 className="font-(family-name:--font-mincho) text-[calc(var(--body)*1.2)] leading-[2] font-medium tracking-[0.06em] wrap-anywhere break-keep text-white">
        {heading}
      </h3>

      <Spacer size="xs" />

      <p className="font-(family-name:--font-gothic) text-[calc(var(--body)*0.85)] leading-[1.95] wrap-anywhere break-keep text-white/75">
        {description}
      </p>
    </li>
  );
}
