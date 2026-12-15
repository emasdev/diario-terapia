import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const HabitsScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Gestión de hábitos</h1>
        <p className={styles.description}>
          Construye y mantiene hábitos positivos.
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};