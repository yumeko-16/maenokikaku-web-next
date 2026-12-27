import styles from './FormBadge.module.scss';

type Props = {
  required?: boolean;
};

export function FormBadge({ required = false }: Props) {
  return (
    <span
      className={styles.badge}
      data-variant={required ? 'required' : 'optional'}
    >
      {required ? '必須' : '任意'}
    </span>
  );
}
