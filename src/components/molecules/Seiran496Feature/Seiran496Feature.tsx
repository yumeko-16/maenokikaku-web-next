import Image from 'next/image';
import styles from './Seiran496Feature.module.scss';

type Props =
  | { variant?: undefined }
  | {
      variant: 'single';
      src: string;
      alt: string;
      width: number;
      height: number;
    };

export function Seiran496Feature(props: Props = {}) {
  if (props.variant === 'single') {
    const { src, alt, width, height } = props;

    return (
      <div className={styles.root} data-variant="single">
        <Image
          className={styles.single}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <Image
        className={styles.main}
        src="/images/screens/temple_member_registry.webp"
        alt="青藍システム496の檀家台帳画面"
        width={840}
        height={544}
        loading="lazy"
      />

      <Image
        className={styles.sub}
        src="/images/seiran496/main.webp"
        alt="青藍システム496のメイン画面"
        width="436"
        height="449"
        loading="lazy"
      />
    </div>
  );
}
