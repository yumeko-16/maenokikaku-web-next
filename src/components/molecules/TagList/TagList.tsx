import styles from './TagList.module.scss';

type Props = {
  tags: string[];
};

export function TagList({ tags }: Props) {
  return (
    <ul className={styles.list}>
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
