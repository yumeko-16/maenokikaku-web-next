import styles from './Divider.module.scss';

type Props = {
  orientation?: 'vertical' | 'horizontal';
};

export function Divider({ orientation = 'horizontal' }: Props) {
  return (
    <hr
      className={
        orientation === 'vertical' ? styles.vertical : styles.horizontal
      }
      aria-hidden="true"
    />
  );
}
