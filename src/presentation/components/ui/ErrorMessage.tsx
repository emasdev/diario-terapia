import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  children: string;
}

export const ErrorMessage = ({ children }: ErrorMessageProps) => {
  return (
    <span role="alert" className={styles.error}>
      {children}
    </span>
  );
};