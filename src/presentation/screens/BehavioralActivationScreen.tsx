import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const BehavioralActivationScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Activación conductual</h1>
        <p className={styles.description}>
          Planifica actividades que mejoran tu estado de ánimo.
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};