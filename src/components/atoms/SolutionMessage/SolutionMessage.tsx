import styles from './SolutionMessage.module.scss';

export function SolutionMessage() {
  return (
    <p className={styles.paragraph}>
      お悩みは、すべて
      <wbr />「<em>青藍システム496</em>」で
      <wbr />
      解決できます。
    </p>
  );
}
