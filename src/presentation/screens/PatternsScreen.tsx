import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const PatternsScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Patrones personales</h1>
        <p className={styles.description}>
          Observa recurrencias en tus registros.
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};