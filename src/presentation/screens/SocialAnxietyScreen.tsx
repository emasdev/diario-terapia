import { Card } from '@presentation/components/ui';
import styles from './PlaceholderScreen.module.css';

export const SocialAnxietyScreen = () => {
  return (
    <div className={styles.container}>
      <Card>
        <h1 className={styles.title}>Ansiedad social</h1>
        <p className={styles.description}>
          Registra y analiza situaciones sociales y ansiedad.
        </p>
        <p className={styles.status}>Por implementar</p>
      </Card>
    </div>
  );
};