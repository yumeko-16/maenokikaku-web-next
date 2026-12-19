import styles from './Seiran496Points.module.scss';

export function Seiran496Points() {
  return (
    <ul>
      {POINTS.map((point, index) => (
        <li key={point} className={styles.item}>
          <span className={styles.number}>
            {String(index + 1).padStart(2, '0')}
          </span>

          <p className={styles.text}>{point}</p>
        </li>
      ))}
    </ul>
  );
}

const POINTS = [
  '寺院管理ソフトの決定版',
  '檀家・会計管理を連動',
  '豊富な帳票で業務効率化',
  '安心の保守機能',
  '寺院内LANで信徒検索',
];
