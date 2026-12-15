import styles from './LoadingSpinner.module.css';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

export const LoadingSpinner = ({ size = 'md' }: LoadingSpinnerProps) => {
  return (
    <div className={`${styles.spinner} ${styles[size]}`} role="status" aria-label="Cargando">
      <span className={styles.srOnly}>Cargando...</span>
    </div>
  );
};