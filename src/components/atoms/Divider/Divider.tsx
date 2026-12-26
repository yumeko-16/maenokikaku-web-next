import styles from './Divider.module.scss';

type Props = {
  orientation?: 'vertical' | 'horizontal';
  color?: 'main' | 'subLight';
};

export function Divider({ orientation = 'horizontal', color = 'main' }: Props) {
  return (
    <hr
      className={styles.root}
      data-orientation={orientation}
      data-color={color}
      aria-hidden="true"
    />
  );
}
