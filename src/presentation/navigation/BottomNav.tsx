import { NavLink } from 'react-router-dom';
import { routes } from './routes';
import styles from './BottomNav.module.css';

const navItems = [
  { to: routes.home, label: 'Inicio', icon: '🏠' },
  { to: routes.thoughts, label: 'Pensamientos', icon: '💭' },
  { to: routes.habits, label: 'Hábitos', icon: '✓' },
  { to: routes.history, label: 'Historial', icon: '📊' },
  { to: routes.settings, label: 'Ajustes', icon: '⚙️' },
];

export const BottomNav = () => {
  return (
    <nav className={styles.bottomNav}>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ''}`
          }
        >
          <span className={styles.icon}>{item.icon}</span>
          <span className={styles.label}>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};