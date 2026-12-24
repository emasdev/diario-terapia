import { Link, useLocation, useNavigate } from 'react-router-dom';
import { routes } from '@presentation/navigation/routes';
import { usePrivacy } from '@presentation/context/PrivacyContext';
import styles from './Header.module.css';

interface HeaderProps {
  title?: string;
}

const navItems = [
  { label: 'Inicio', path: routes.home },
  { label: 'Pensamientos', path: routes.thoughts },
  { label: 'Historial', path: routes.history },
  { label: 'Configuración', path: routes.settings },
];

export const Header = ({ title = 'Diario-Terapia' }: HeaderProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { privacyMode, togglePrivacyMode } = usePrivacy();
  const isHome = location.pathname === routes.home;

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(routes.home);
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.leftGroup}>
          {!isHome && (
            <button
              type="button"
              onClick={handleBack}
              className={styles.backButton}
              aria-label="Regresar a la página anterior"
            >
              ← Volver
            </button>
          )}
          <Link to={routes.home} className={styles.logo}>
            <span className={styles.logoIcon}>D</span>
            <span className={styles.logoText}>{title}</span>
          </Link>
        </div>

        <div className={styles.rightGroup}>
          <nav className={styles.nav} aria-label="Navegación principal">
            {navItems.map((item) => {
              const isActive =
                item.path === routes.home
                  ? location.pathname === routes.home
                  : location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={togglePrivacyMode}
            className={`${styles.privacyButton} ${privacyMode ? styles.privacyButtonActive : ''}`}
            aria-label={privacyMode ? 'Desactivar modo privado' : 'Activar modo privado'}
            title={privacyMode ? 'Modo privado activo (clic para mostrar textos)' : 'Modo privado desactivado (clic para ocultar textos)'}
          >
            {privacyMode ? '🙈' : '👁️'}
          </button>
        </div>
      </div>
    </header>
  );
};
