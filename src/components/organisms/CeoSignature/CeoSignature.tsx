import styles from './CeoSignature.module.scss';

export function CeoSignature() {
  return (
    <p className={styles.root}>
      <span className={styles.role}>株式会社前野企画　代表取締役社長</span>
      <strong className={styles.name}>前野 太</strong>
    </p>
  );
}
