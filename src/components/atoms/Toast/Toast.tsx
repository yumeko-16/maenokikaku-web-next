import styles from './Toast.module.scss';

type Props = {
  status: 'success' | 'error';
};

export function Toast({ status }: Props) {
  return (
    <div className={styles.toast} data-status={status}>
      {status === 'success'
        ? '送信が完了しました！'
        : '送信に失敗しました。入力内容をご確認ください。'}
    </div>
  );
}
