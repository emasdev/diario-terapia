import type { TextareaHTMLAttributes } from 'react';
import { useId } from 'react';
import styles from './Textarea.module.css';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = ({ label, error, className = '', id, ...props }: TextareaProps) => {
  const generatedId = useId();
  const textareaId = id || props.name || generatedId;
  const errorId = `${textareaId}-error`;
  
  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${styles.textarea} ${error ? styles.error : ''} ${className}`}
        {...props}
      />
      {error && <span id={errorId} role="alert" className={styles.errorText}>{error}</span>}
    </div>
  );
};