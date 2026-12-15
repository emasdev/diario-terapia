import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const HistoryScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Historial y estadísticas</h1>
        <p className={styles.description}>
          Consulta tus registros, observa patrones y estadísticas.
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};