import styles from './Problems.module.scss';

export function Problems() {
  return (
    <ol>
      {PROBLEMS.map((problem, index) => (
        <li key={problem} className={styles.item}>
          <span className={styles.num}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className={styles.text}>{problem}</p>
        </li>
      ))}
    </ol>
  );
}

const PROBLEMS = [
  '万一の災害で寺務に必要な書類が消失する恐れがある。',
  '住職しか分からない情報が多く、引き継ぎに不安がある。',
  '寺院管理ソフトは難しそうで導入に踏み切れない。',
  '寺院管理ソフトの種類が多くて、どれを選べば良いか分からない。',
];
