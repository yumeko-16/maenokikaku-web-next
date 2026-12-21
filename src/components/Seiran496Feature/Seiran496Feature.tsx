import Image from 'next/image';
import styles from './Seiran496Feature.module.scss';

export function Seiran496Feature() {
  return (
    <div className={styles.wrapper}>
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
