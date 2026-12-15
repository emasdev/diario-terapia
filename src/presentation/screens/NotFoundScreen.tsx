import { Link } from 'react-router-dom';
import { routes } from '@presentation/navigation/routes';
import { Card, Button } from '@presentation/components/ui';
import styles from './NotFoundScreen.module.css';

export const NotFoundScreen = () => {
  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <h1 className={styles.title}>404</h1>
        <p className={styles.description}>
          La página que buscas no existe o ha sido movida.
        </p>
        <div className={styles.actions}>
          <Link to={routes.home}>
            <Button size="lg">Ir al inicio</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};