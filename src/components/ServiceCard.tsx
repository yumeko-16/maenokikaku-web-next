import Image from 'next/image';

type Props = {
  image: {
    src: string;
    width: number;
    height: number;
  };
  number: string;
  kanji: string;
  heading: string;
  description: string;
};

export function ServiceCard({
  image,
  number,
  kanji,
  heading,
  description,
}: Props) {
  return (
    <div className="group relative isolate grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-x-5 overflow-hidden bg-(--main) px-5 py-6 text-white md:min-h-[340px] md:grid-cols-1 md:grid-rows-[1fr_auto] md:pt-[22px] md:pb-[26px] xl:min-h-[400px]">
      <div className="absolute inset-0 -z-20">
        <Image
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes="(min-width: 1280px) calc((min(92vw, 1200px) - 42px) / 4),(min-width: 768px) calc((92vw - 14px) / 2), 92vw"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(16_20_40_/_35%)_0%,rgb(16_20_40_/_55%)_45%,rgb(16_20_40_/_92%)_100%)] transition-colors duration-[600ms] group-hover:bg-[linear-gradient(180deg,rgb(31_39_71_/_55%)_0%,rgb(31_39_71_/_70%)_45%,rgb(16_20_40_/_95%)_100%)]" />

      <span className="absolute top-[22px] right-[22px] hidden font-(family-name:--font-en) text-white/70 md:block">
        {number}
      </span>

      <span
        aria-hidden="true"
        className="font-(family-name:--font-mincho) text-[calc(var(--body)*2)] leading-[1.15] font-medium tracking-[0.08em] [text-shadow:0_2px_20px_rgba(0,0,0,0.3)] [writing-mode:vertical-rl] md:justify-self-start md:text-[calc(var(--body)*2.55)]"
      >
        {kanji}
      </span>

      <div>
        <h3 className="mb-3 border-be border-be-white/16 pb-3 font-(family-name:--font-mincho) text-[calc(var(--body)*1.05)] leading-[1.6] font-medium tracking-[0.04em]">
          {heading}
        </h3>

        <p className="font-(family-name:--font-gothic) text-[calc(var(--body)*0.8)] leading-[1.9] text-white/82">
          {description}
        </p>
      </div>
    </div>
  );
}
