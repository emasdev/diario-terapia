import type { LabelHTMLAttributes } from 'react';
import styles from './Label.module.css';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const Label = ({ required, children, className = '', ...props }: LabelProps) => {
  return (
    <label className={`${styles.label} ${className}`} {...props}>
      {children}
      {required && <span aria-hidden="true" className={styles.required}>*</span>}
    </label>
  );
};