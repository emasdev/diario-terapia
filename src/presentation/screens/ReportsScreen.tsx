import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const ReportsScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Informes</h1>
        <p className={styles.description}>
          Genera informes de tu progreso.
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};