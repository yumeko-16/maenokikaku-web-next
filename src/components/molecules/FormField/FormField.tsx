import { ReactNode } from 'react';
import { FormBadge } from '@/components/atoms/FormBadge/FormBadge';
import styles from './FormField.module.scss';

type Props = {
  htmlFor: string;
  label: string;
  required?: boolean;
  error?: boolean;
  errorMessage?: string;
  children: ReactNode;
};

export function FormField({
  htmlFor,
  label,
  required,
  error,
  errorMessage,
  children,
}: Props) {
  return (
    <div className={styles.row}>
      <label className={styles.label} htmlFor={htmlFor}>
        {label}
        <FormBadge required={required} />
      </label>
      <div className={styles.field}>
        {children}
        {error && <p className={styles.errorMessage}>{errorMessage}</p>}
      </div>
    </div>
  );
}
