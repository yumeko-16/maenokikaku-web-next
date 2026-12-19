import Image from 'next/image';
import styles from './ServiceCard.module.scss';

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
    <div className={styles.root}>
      <div className={styles.feature}>
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes="(min-width: 1280px) calc((min(92vw, 1200px) - 42px) / 4),(min-width: 768px) calc((92vw - 14px) / 2), 92vw"
        />
      </div>

      <div className={styles.overlay} />
      <span className={styles.number}>{number}</span>
      <span aria-hidden="true" className={styles.kanji}>
        {kanji}
      </span>

      <div>
        <h3 className={styles.heading}>{heading}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
