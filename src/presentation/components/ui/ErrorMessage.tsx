import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  children: string;
}

export const ErrorMessage = ({ children }: ErrorMessageProps) => {
  return (
    <span className={styles.error}>
      {children}
    </span>
  );
};