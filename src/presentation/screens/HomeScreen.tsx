import { Link } from 'react-router-dom';
import { routes } from '@presentation/navigation/routes';
import { Card, Button } from '@presentation/components/ui';
import styles from './HomeScreen.module.css';

const modules = [
  {
    id: 'thoughts',
    title: 'Registro de pensamientos',
    description: 'Identifica y desafía pensamientos automáticos',
    icon: '💭',
    route: routes.thoughts,
    color: 'botanical'
  },
  {
    id: 'schemas',
    title: 'Terapia de esquemas',
    description: 'Reconoce patrones de pensamiento inflexibles',
    icon: '🔷',
    route: routes.schemas,
    color: 'sand'
  },
  {
    id: 'social-anxiety',
    title: 'Ansiedad social',
    description: 'Registra y analiza situaciones sociales',
    icon: '👥',
    route: routes.socialAnxiety,
    color: 'terracotta'
  },
  {
    id: 'habits',
    title: 'Gestión de hábitos',
    description: 'Incorpora hábitos positivos y reduce conductas no deseadas',
    icon: '✓',
    route: routes.habits,
    color: 'botanical'
  },
  {
    id: 'behavioral-activation',
    title: 'Activación conductual',
    description: 'Planifica actividades que mejoran tu estado de ánimo',
    icon: '⚡',
    route: routes.behavioralActivation,
    color: 'sand'
  },
  {
    id: 'history',
    title: 'Historial y estadísticas',
    description: 'Consulta tus registros y observa patrones',
    icon: '📊',
    route: routes.history,
    color: 'secondary'
  }
];

export const HomeScreen = () => {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Date cuenta</h1>
        <p className={styles.subtitle}>Sé coherente. Actúa.</p>
        <p className={styles.description}>
          Una aplicación para el autoconocimiento y la reflexión psicológica.
        </p>
      </section>

      <section className={styles.modules}>
        <h2 className={styles.sectionTitle}>Módulos</h2>
        <div className={styles.moduleGrid}>
          {modules.map((module) => (
            <Link key={module.id} to={module.route} className={styles.moduleLink}>
              <Card className={`${styles.moduleCard} ${styles[module.color]}`}>
                <span className={styles.moduleIcon}>{module.icon}</span>
                <h3 className={styles.moduleTitle}>{module.title}</h3>
                <p className={styles.moduleDescription}>{module.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.quickActions}>
        <h2 className={styles.sectionTitle}>Acciones rápidas</h2>
        <div className={styles.actionButtons}>
          <Link to={routes.thoughtsNew} className={styles.actionLink}>
            <Button size="lg">Nuevo pensamiento</Button>
          </Link>
          <Link to={routes.habitsNew} className={styles.actionLink}>
            <Button variant="secondary" size="lg">Nuevo hábito</Button>
          </Link>
          <Link to={routes.history} className={styles.actionLink}>
            <Button variant="ghost" size="lg">Ver historial</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};