import { Link } from 'react-router-dom';
import { routes } from '@presentation/navigation/routes';
import styles from './Header.module.css';

interface HeaderProps {
  title?: string;
}

export const Header = ({ title = 'Diario-Terapia' }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to={routes.home} className={styles.logo}>
          <span className={styles.logoIcon}>D</span>
          <span className={styles.logoText}>{title}</span>
        </Link>
      </div>
    </header>
  );
};